"""Cenas originais do Universo (U01–U03): a lata de cada sabor em um lugar.

    python scenes.py <pasta-de-saida> [largura] [amostras]
"""

import math
import pathlib
import random
import sys

import bpy
from mathutils import Vector

from render import area, can_model, condensation, material, rgb

GROUND = -2.41


def emitter(name, color, strength):
    mat = material(name, color, 0.0, 0.5)
    shader = mat.node_tree.nodes['Principled BSDF']
    shader.inputs['Emission Color'].default_value = (*color, 1)
    shader.inputs['Emission Strength'].default_value = strength
    return mat


def add(name, mat):
    obj = bpy.context.object
    obj.name = name
    obj.data.materials.append(mat)
    return obj


def sphere(location, radius, mat, subdivisions=2):
    bpy.ops.mesh.primitive_ico_sphere_add(subdivisions=subdivisions, radius=radius, location=location)
    return add('esfera', mat)


def floor(color, roughness, metallic=0.0):
    bpy.ops.mesh.primitive_plane_add(size=200, location=(0, 0, GROUND))
    return add('chao', material('chao', color, metallic, roughness))


def stripe(x, y, width, length, angle, mat):
    bpy.ops.mesh.primitive_plane_add(size=1, location=(x, y, GROUND + 0.005))
    obj = add('faixa', mat)
    obj.scale, obj.rotation_euler.z = (width, length, 1), angle


def street(random_):
    floor(rgb('#14100E'), 0.14, 0.35)
    lamps = [emitter(f'poste-{i}', rgb(c), s) for i, (c, s) in enumerate([('#FF8A2A', 18), ('#FFC46B', 9), ('#FF5A1F', 14)])]
    for i in range(70):
        sphere((random_.uniform(-14, 14), random_.uniform(9, 42), random_.uniform(GROUND + 0.4, 6)), random_.uniform(0.06, 0.2), lamps[i % 3])
    lane = material('faixa-rua', rgb('#F2EFE6'), 0.0, 0.4)
    for i in range(6):
        stripe(3.4, -6 + i * 3.4, 0.22, 1.7, -0.06, lane)


def night(random_):
    floor(rgb('#0B0914'), 0.08, 0.55)
    colors = [emitter('feixe-violeta', rgb('#6B3BFF'), 7), emitter('feixe-claro', rgb('#B59BFF'), 3), emitter('feixe-laranja', rgb('#FF5A1F'), 3)]
    for i in range(16):
        top = Vector((random_.uniform(-9, 9), 16, 11))
        end = Vector((random_.uniform(-13, 13), random_.uniform(12, 30), GROUND))
        middle, direction = (top + end) / 2, end - top
        bpy.ops.mesh.primitive_cylinder_add(radius=random_.uniform(0.02, 0.09), depth=direction.length, location=middle)
        add('feixe', colors[i % 3]).rotation_euler = direction.to_track_quat('Z', 'Y').to_euler()
    for i in range(45):
        sphere((random_.uniform(-13, 13), random_.uniform(14, 36), random_.uniform(GROUND, 3)), random_.uniform(0.05, 0.14), colors[i % 2])


def training(random_):
    floor(rgb('#7A2A14'), 0.85)
    lane = material('raia', rgb('#F2EFE6'), 0.0, 0.7)
    for i in range(-4, 6):
        stripe(i * 2.3 - 1.0, 8, 0.11, 60, -0.32, lane)
    chalk = material('giz', rgb('#F2EFE6'), 0.0, 1.0)
    for _ in range(1400):
        angle, spread = random_.uniform(0, math.tau), abs(random_.gauss(0, 1.5))
        point = (spread * math.cos(angle) * 1.5, random_.gauss(1.6, 1.3), GROUND + abs(random_.gauss(0, 1.5)))
        sphere(point, 0.006 + 0.03 * random_.random() ** 3, chalk, 1)


SCENES = {
    'rua': (street, 'l03-sodio', '#FF5A1F', 3),
    'noite': (night, 'l04-ultravioleta', '#6B3BFF', 8),
    'treino': (training, 'l05-giz', '#FFF1DA', 12),
}


def main():
    out = pathlib.Path(sys.argv[1]).resolve()
    width = int(sys.argv[2]) if len(sys.argv) > 2 else 960
    samples = int(sys.argv[3]) if len(sys.argv) > 3 else 48
    masters = pathlib.Path(__file__).resolve().parent.parent / 'masters'
    for name, (build, label, accent, seed) in SCENES.items():
        bpy.ops.wm.read_factory_settings(use_empty=True)
        scene = bpy.context.scene
        can = can_model(masters / f'label-{label}.png')
        can.rotation_euler.z = math.radians(-14)
        condensation(can)
        build(random.Random(seed))

        camera = bpy.data.cameras.new(name)
        camera.lens, camera.sensor_fit, camera.sensor_height = 70, 'VERTICAL', 36
        eye = bpy.data.objects.new(name, camera)
        eye.location = Vector((1.2, -17.5, 1.5))
        aim = Vector((0.25, 0, 0.35))
        eye.rotation_euler = (aim - eye.location).to_track_quat('-Z', 'Y').to_euler()
        camera.dof.use_dof = True
        camera.dof.focus_distance = (Vector((0, -1, 0)) - eye.location).length
        camera.dof.aperture_fstop = 0.16
        scene.collection.objects.link(eye)
        scene.camera = eye

        tint = rgb(accent)
        area('principal', (-6, -7, 4), 800, 3.0, (1.0, 0.95, 0.9))
        area('contorno', (5, 3, 1.5), 1100, 2.0, tint)
        area('contorno-2', (-5, 3, 0), 600, 2.0, (0.2, 0.08, 1.0) if name != 'noite' else rgb('#FF5A1F'))

        world = bpy.data.worlds.new('ceu')
        scene.world = world
        world.use_nodes = True
        world.node_tree.nodes['Background'].inputs['Color'].default_value = (*rgb('#0B0B12'), 1)

        scene.render.engine = 'CYCLES'
        scene.cycles.device, scene.cycles.samples, scene.cycles.seed = 'CPU', samples, 0
        scene.cycles.use_denoising = True
        scene.view_settings.view_transform = 'Standard'
        scene.render.resolution_x, scene.render.resolution_y = width, width * 5 // 4
        scene.render.image_settings.file_format = 'PNG'
        scene.render.filepath = str(out / f'universo-{name}.png')
        bpy.ops.render.render(write_still=True)


main()
