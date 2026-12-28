"""Modelo próprio da lata VOLT, sem assets de terceiros. O rótulo entra como textura externa.

    python render.py --camera hero --label ../masters/label-l00-linha.png --out ../masters/a01-proof.png \
        [--width 600] [--samples 64] [--save can.blend]
"""

import argparse
import math
import pathlib
import random
import sys

import bpy
import bmesh  # só existe depois de importar o bpy
from mathutils import Vector

# Câmeras de A01–A04 (mesma cena) e A08–A10: posição, alvo, lente (mm), proporção L/A, giro da lata (graus).
CAMERAS = {
    'hero': ((0, -17.5, 4.3), (0, 0, 0.02), 105, (1, 2), -12),
    'front': ((0, -18, 0), (0, 0, 0), 105, (1, 2), 0),
    'top': ((0, -10, 12.5), (0, 0, 0.45), 105, (1, 1), 0),
    'finish': ((1.2, -9.5, 4.6), (0.1, -0.7, 1.45), 130, (4, 5), -24),
}

SEGMENTS = 144
LABEL_BOTTOM, LABEL_TOP = -2.10, 2.09
# Perfil de revolução (raio, altura), de baixo para cima.
PROFILE = [
    (0.0, -2.22), (0.55, -2.25), (0.72, -2.38), (0.80, -2.40), (0.90, -2.33),
    (1.0, -2.16), (1.0, LABEL_BOTTOM), (1.0, LABEL_TOP), (1.0, 2.14),
    (0.97, 2.22), (0.86, 2.38), (0.855, 2.44), (0.875, 2.47), (0.865, 2.50),
    (0.83, 2.50), (0.80, 2.42), (0.74, 2.40), (0.0, 2.41),
]


def material(name, color, metallic, roughness, image=None):
    result = bpy.data.materials.new(name)
    result.use_nodes = True
    nodes = result.node_tree.nodes
    shader = nodes['Principled BSDF']
    shader.inputs['Base Color'].default_value = (*color, 1)
    shader.inputs['Metallic'].default_value = metallic
    shader.inputs['Roughness'].default_value = roughness
    if image:
        texture = nodes.new('ShaderNodeTexImage')
        texture.image = bpy.data.images.load(str(image))
        texture.interpolation = 'Cubic'
        result.node_tree.links.new(texture.outputs['Color'], shader.inputs['Base Color'])
    return result


def body(label):
    mesh = bmesh.new()
    uv = mesh.loops.layers.uv.new()
    # Um anel extra na emenda (i == SEGMENTS) permite UV de 0 a 1 sem costura visível.
    rings = []
    for radius, height in PROFILE:
        ring = []
        for i in range(SEGMENTS):
            angle = (i / SEGMENTS - 0.5) * math.tau
            ring.append(mesh.verts.new((radius * math.sin(angle), -radius * math.cos(angle), height)))
        rings.append(ring)
    for row in range(len(PROFILE) - 1):
        low, high = PROFILE[row][1], PROFILE[row + 1][1]
        printed = low >= LABEL_BOTTOM and high <= LABEL_TOP and PROFILE[row][0] == PROFILE[row + 1][0] == 1.0
        for i in range(SEGMENTS):
            j = (i + 1) % SEGMENTS
            face = mesh.faces.new((rings[row][i], rings[row][j], rings[row + 1][j], rings[row + 1][i]))
            face.smooth = True
            face.material_index = 1 if printed else 0
            if printed:
                v0 = (low - LABEL_BOTTOM) / (LABEL_TOP - LABEL_BOTTOM)
                v1 = (high - LABEL_BOTTOM) / (LABEL_TOP - LABEL_BOTTOM)
                coords = ((i / SEGMENTS, v0), ((i + 1) / SEGMENTS, v0), ((i + 1) / SEGMENTS, v1), (i / SEGMENTS, v1))
                for loop, coord in zip(face.loops, coords):
                    loop[uv].uv = coord
    bmesh.ops.remove_doubles(mesh, verts=mesh.verts, dist=1e-6)
    data = bpy.data.meshes.new('can')
    mesh.to_mesh(data)
    mesh.free()
    data.materials.append(material('aluminio', (0.55, 0.57, 0.60), 1.0, 0.28))
    data.materials.append(material('rotulo', (1, 1, 1), 0.35, 0.34, label))
    obj = bpy.data.objects.new('can', data)
    bpy.context.scene.collection.objects.link(obj)
    return obj


def ring(name, major, minor, location, scale, parent, mat):
    bpy.ops.mesh.primitive_torus_add(major_radius=major, minor_radius=minor, major_segments=64, location=location)
    obj = bpy.context.object
    obj.name, obj.scale, obj.parent = name, scale, parent
    obj.data.materials.append(mat)
    bpy.ops.object.shade_smooth()


def can_model(label):
    """Corpo, anel e rebite: a mesma geometria para todos os sabores."""
    can = body(pathlib.Path(label).resolve())
    metal = can.data.materials[0]
    ring('anel', 0.19, 0.045, (0, -0.16, 2.46), (1, 1.35, 0.6), can, metal)
    bpy.ops.mesh.primitive_cylinder_add(radius=0.12, depth=0.04, location=(0, 0.12, 2.43))
    rivet = bpy.context.object
    rivet.parent, rivet.scale = can, (1, 1.6, 1)
    rivet.data.materials.append(metal)
    return can


def area(name, location, energy, size, color):
    light = bpy.data.lights.new(name, 'AREA')
    light.energy, light.size, light.color = energy, size, color
    obj = bpy.data.objects.new(name, light)
    obj.location = location
    obj.rotation_euler = (-Vector(location)).to_track_quat('-Z', 'Y').to_euler()
    bpy.context.scene.collection.objects.link(obj)


def rgb(value):
    """Hex sRGB para RGB linear."""
    channels = (int(value[i:i + 2], 16) / 255 for i in (1, 3, 5))
    return tuple(c / 12.92 if c <= 0.04045 else ((c + 0.055) / 1.055) ** 2.4 for c in channels)


def condensation(can, seed=5, count=420):
    """Gotas de água sobre o rótulo: uma malha só, repetida."""
    random_ = random.Random(seed)
    bpy.ops.mesh.primitive_uv_sphere_add(segments=12, ring_count=8, radius=1)
    source = bpy.context.object
    mesh = source.data
    bpy.ops.object.shade_smooth()
    bpy.data.objects.remove(source)
    water = material('agua', (0.9, 0.93, 1.0), 0.0, 0.04)
    shader = water.node_tree.nodes['Principled BSDF']
    shader.inputs['Transmission Weight'].default_value = 0.92
    shader.inputs['IOR'].default_value = 1.33
    mesh.materials.append(water)
    for i in range(count):
        angle = random_.uniform(-math.pi, math.pi)
        size = 0.008 + 0.045 * random_.random() ** 3
        drop = bpy.data.objects.new(f'gota-{i}', mesh)
        drop.location = (1.002 * math.sin(angle), -1.002 * math.cos(angle), random_.uniform(LABEL_BOTTOM, LABEL_TOP))
        drop.rotation_euler.z = angle - math.pi / 2
        drop.scale = (size * 0.5, size, size * random_.uniform(1.0, 1.7))
        drop.parent = can
        bpy.context.scene.collection.objects.link(drop)


def ribbon(name, color, strength, thickness, phase, start, end, lift):
    """Trecho da fita em hélice que dá a volta na lata, afinando nas pontas."""
    curve = bpy.data.curves.new(name, 'CURVE')
    curve.dimensions, curve.bevel_depth, curve.bevel_resolution = '3D', thickness, 4
    curve.use_fill_caps = True
    points = 90
    spline = curve.splines.new('POLY')
    spline.points.add(points - 1)
    for i in range(points):
        local = i / (points - 1)
        t = start + (end - start) * local
        angle = phase + t * math.tau * 1.75
        radius = 1.24 + 0.07 * math.sin(t * math.pi * 3) + 0.025 * math.sin(t * 61 + phase)
        z = -1.85 + 2.7 * t + lift + 0.05 * math.sin(t * 37)
        spline.points[i].co = (radius * math.sin(angle), -radius * math.cos(angle), z, 1)
        swell = 1 + 0.55 * math.sin(t * 29 + phase) * math.sin(t * 13)
        spline.points[i].radius = max(0.02, math.sin(local * math.pi) ** 0.55 * swell)
    mat = material(name, color, 0.0, 0.18)
    shader = mat.node_tree.nodes['Principled BSDF']
    shader.inputs['Emission Color'].default_value = (*color, 1)
    shader.inputs['Emission Strength'].default_value = strength
    curve.materials.append(mat)
    obj = bpy.data.objects.new(name, curve)
    bpy.context.scene.collection.objects.link(obj)
    return obj


def limit_line(accent):
    """A linha do limite: uma fita que se rompe e um fio claro em contraponto."""
    spin = bpy.data.objects.new('giro-fita', None)
    bpy.context.scene.collection.objects.link(spin)
    for part in (
        ribbon('fita-a', accent, 1.5, 0.078, 0.4, 0.0, 0.60, 0.0),
        ribbon('fita-b', accent, 1.5, 0.078, 0.4, 0.665, 1.0, 0.16),
        ribbon('fio', rgb('#F2EFE6'), 1.4, 0.012, 0.4 + math.pi, 0.12, 0.92, 0.45),
    ):
        part.parent = spin
    splashes(spin, accent)
    return spin


def splashes(spin, color, seed=9, count=70):
    """Respingos em suspensão ao longo da fita."""
    random_ = random.Random(seed)
    bpy.ops.mesh.primitive_uv_sphere_add(segments=12, ring_count=8, radius=1)
    source = bpy.context.object
    bpy.ops.object.shade_smooth()
    mesh = source.data
    bpy.data.objects.remove(source)
    mat = material('respingo', color, 0.0, 0.12)
    shader = mat.node_tree.nodes['Principled BSDF']
    shader.inputs['Emission Color'].default_value = (*color, 1)
    shader.inputs['Emission Strength'].default_value = 1.3
    mesh.materials.append(mat)
    for i in range(count):
        t = random_.random()
        angle = 0.4 + t * math.tau * 1.75 + random_.uniform(-0.25, 0.25)
        radius = random_.uniform(1.12, 1.38)
        drop = bpy.data.objects.new(f'respingo-{i}', mesh)
        drop.location = (radius * math.sin(angle), -radius * math.cos(angle), -1.85 + 2.7 * t + random_.uniform(-0.4, 0.45))
        size = 0.008 + 0.05 * random_.random() ** 3
        drop.scale = (size, size, size * random_.uniform(1.0, 1.9))
        drop.parent = spin
        bpy.context.scene.collection.objects.link(drop)


def ease(t):
    return t * t * (3 - 2 * t)


def main():
    parser = argparse.ArgumentParser()
    parser.add_argument('--camera', choices=CAMERAS, default='hero')
    parser.add_argument('--label', required=True)
    parser.add_argument('--out', required=True)
    parser.add_argument('--width', type=int, default=600)
    parser.add_argument('--samples', type=int, default=64)
    parser.add_argument('--save')
    parser.add_argument('--accent', default='#FF5A1F')
    parser.add_argument('--line', action='store_true', help='fita de energia em volta da lata')
    parser.add_argument('--drops', action='store_true', help='condensação sobre o rótulo')
    parser.add_argument('--frames', type=int, default=0, help='sequência de apresentação: --out vira a pasta')
    args = parser.parse_args(sys.argv[1:])

    bpy.ops.wm.read_factory_settings(use_empty=True)
    scene = bpy.context.scene
    can = can_model(args.label)
    accent = rgb(args.accent)
    if args.drops:
        condensation(can)
    spin = limit_line(accent) if args.line else None

    position, target, lens, (w, h), turn = CAMERAS[args.camera]
    can.rotation_euler.z = math.radians(turn)
    camera = bpy.data.cameras.new(args.camera)
    camera.lens, camera.sensor_fit, camera.sensor_height = lens, 'VERTICAL', 36
    eye = bpy.data.objects.new(args.camera, camera)
    eye.location = position
    eye.rotation_euler = (Vector(target) - Vector(position)).to_track_quat('-Z', 'Y').to_euler()
    scene.collection.objects.link(eye)
    scene.camera = eye

    area('principal', (-6, -7, 3), 750, 3.0, (1.0, 0.96, 0.92))
    area('preenchimento', (4, -8, -1), 140, 6.0, (0.85, 0.88, 1.0))
    area('contorno-quente', (5.5, 2.5, 1), 900, 2.0, accent)
    area('contorno-violeta', (-5.5, 3, -0.5), 700, 2.0, (0.20, 0.08, 1.0))
    area('topo', (0, -1, 7), 250, 3.0, (1.0, 1.0, 1.0))

    world = bpy.data.worlds.new('estudio')
    scene.world = world
    world.use_nodes = True
    world.node_tree.nodes['Background'].inputs['Color'].default_value = (0.05, 0.05, 0.07, 1)

    scene.render.engine = 'CYCLES'
    scene.cycles.device = 'CPU'
    scene.cycles.samples = args.samples
    scene.cycles.seed = 0
    scene.cycles.use_denoising = True
    scene.view_settings.view_transform = 'Standard'
    scene.render.resolution_x, scene.render.resolution_y = args.width, args.width * h // w
    scene.render.film_transparent = True
    scene.render.image_settings.file_format = 'PNG'
    scene.render.image_settings.color_mode = 'RGBA'
    scene.render.filepath = str(pathlib.Path(args.out).resolve())
    if args.save:
        bpy.ops.wm.save_as_mainfile(filepath=str(pathlib.Path(args.save).resolve()), relative_remap=True)
        bpy.ops.file.make_paths_relative()
        bpy.ops.wm.save_mainfile()
    if not args.frames:
        bpy.ops.render.render(write_still=True)
        return

    # Apresentação: uma volta completa, chegando de cima até o enquadramento principal.
    folder = pathlib.Path(args.out).resolve()
    for frame in range(args.frames):
        k = ease(frame / (args.frames - 1))
        can.rotation_euler.z = math.radians(turn - 360 * (1 - k))
        if spin:
            spin.rotation_euler.z = math.radians(220 * (1 - k))
        start = Vector((0, -15.5, 9.5))
        eye.location = start.lerp(Vector(position), k)
        eye.rotation_euler = (Vector(target) - eye.location).to_track_quat('-Z', 'Y').to_euler()
        scene.render.filepath = str(folder / f'{frame:03d}.png')
        bpy.ops.render.render(write_still=True)


if __name__ == '__main__':
    main()
