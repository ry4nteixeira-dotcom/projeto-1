import { labelUrl, loadRenderer, onRendererLost } from '../../components/can3d/loader';
import { holdAtEnd } from './hold';

/** Quanto a fita está girada quando a apresentação começa (render.py, `--frames`). */
const RIBBON_FROM = (220 * Math.PI) / 180;

interface RevealEvents {
  /** A lata 3D e o GSAP chegaram: o canvas já desenha. */
  readonly onReady: () => void;
  /** Sem WebGL ou algo não carregou: quem chamou fica com a lata parada. */
  readonly onError: () => void;
}

/**
 * Apresentação presa à rolagem: a lata dá uma volta completa e a câmera desce do topo até o
 * enquadramento principal, desenhada ao vivo (sem saltos entre quadros). O GSAP só controla
 * elementos deste palco (o Motion não toca neles) e só é baixado quando o palco se aproxima
 * da tela. A rolagem continua nativa.
 */
export function startReveal(root: HTMLElement, canvas: HTMLCanvasElement, { onReady, onError }: RevealEvents): () => void {
  let cancelled = false;
  let revert = () => {};

  const observer = new IntersectionObserver(
    async ([entry]) => {
      if (!entry?.isIntersecting) return;
      observer.disconnect();
      const url = labelUrl('linha');
      const modules = await Promise.all([
        import('gsap'),
        import('gsap/ScrollTrigger'),
        loadRenderer().then(async (renderer) => {
          await renderer?.load(url);
          return renderer;
        }),
      ]).catch(() => null);
      if (cancelled) return;
      const context = canvas.getContext('2d');
      const renderer = modules?.[2];
      if (!modules || !renderer || !context) {
        onError();
        return;
      }
      const [{ gsap }, { ScrollTrigger }] = modules;
      gsap.registerPlugin(ScrollTrigger);

      const state = { progress: 0 };
      const draw = () => {
        const p = state.progress;
        const eased = p * p * (3 - 2 * p);
        renderer.draw(context, {
          label: url,
          accent: '#FF5A1F',
          angle: -Math.PI * 2 * (1 - eased),
          ribbon: RIBBON_FROM * (1 - eased),
          lift: eased,
          // O pulso de energia sobe a fita junto com a rolagem.
          pulse: p * 1.3 - 0.15,
        });
        canvas.dataset['progress'] = String(Math.round(p * 100));
      };
      const resize = () => {
        const height = Math.round(canvas.clientHeight * Math.min(2, window.devicePixelRatio || 1));
        if (!height || canvas.height === height) return;
        canvas.height = height;
        canvas.width = Math.round(height / 2);
        draw();
      };
      resize();
      draw();
      const sizeObserver = new ResizeObserver(resize);
      sizeObserver.observe(canvas);
      const unsubscribeLost = onRendererLost(onError);
      onReady();

      const scope = gsap.context(() => {
        const captions = gsap.utils.toArray<HTMLElement>('[data-caption]');
        const timeline = gsap.timeline({
          defaults: { ease: 'none' },
          // Atraso curto: a volta termina enquanto a página ainda está segura.
          scrollTrigger: { trigger: root, start: 'top top', end: 'bottom bottom', scrub: 0.4 },
        });
        timeline.to(state, { progress: 1, duration: 3, onUpdate: draw }, 0);
        timeline.fromTo('[data-row="1"]', { xPercent: 0 }, { xPercent: -30, duration: 3 }, 0);
        timeline.fromTo('[data-row="2"]', { xPercent: -30 }, { xPercent: 0, duration: 3 }, 0);
        timeline.fromTo('[data-glow]', { scale: 0.6, opacity: 0.2 }, { scale: 1.15, opacity: 0.7, duration: 3 }, 0);
        // A legenda que sai vai rápido; a que entra assenta. Nenhuma começa devagar.
        captions.forEach((caption, i) => {
          if (i > 0) timeline.fromTo(caption, { autoAlpha: 0, y: 40 }, { autoAlpha: 1, y: 0, duration: 0.25, ease: 'power3.out' }, i);
          if (i < captions.length - 1) timeline.to(caption, { autoAlpha: 0, y: -40, duration: 0.2, ease: 'power2.out' }, i + 0.75);
        });
        const trigger = timeline.scrollTrigger;
        if (!trigger) return undefined;
        return holdAtEnd(() => ({ start: trigger.start, end: trigger.end }));
      }, root);
      revert = () => {
        sizeObserver.disconnect();
        unsubscribeLost();
        scope.revert();
      };
    },
    { rootMargin: '100% 0px' },
  );
  observer.observe(root);

  return () => {
    cancelled = true;
    observer.disconnect();
    revert();
  };
}
