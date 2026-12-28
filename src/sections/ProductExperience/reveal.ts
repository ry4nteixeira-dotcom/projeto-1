export const FRAMES = 60;
const frameUrl = (i: number) => `${import.meta.env.BASE_URL}images/reveal/${String(i).padStart(3, '0')}.avif`;

const load = (i: number) =>
  new Promise<HTMLImageElement>((resolve, reject) => {
    const image = new Image();
    image.onload = () => resolve(image);
    image.onerror = reject;
    image.src = frameUrl(i);
  });

/**
 * Apresentação presa à rolagem. O GSAP só controla elementos deste palco (o Motion não toca
 * neles) e só é baixado quando o palco se aproxima da tela. A rolagem continua nativa.
 */
export function startReveal(root: HTMLElement, canvas: HTMLCanvasElement): () => void {
  let cancelled = false;
  let revert = () => {};

  const observer = new IntersectionObserver(
    async ([entry]) => {
      if (!entry?.isIntersecting) return;
      observer.disconnect();
      const [{ gsap }, { ScrollTrigger }, images] = await Promise.all([
        import('gsap'),
        import('gsap/ScrollTrigger'),
        Promise.all(Array.from({ length: FRAMES }, (_, i) => load(i))),
      ]);
      const context = canvas.getContext('2d');
      if (cancelled || !context) return;
      gsap.registerPlugin(ScrollTrigger);

      const draw = (i: number) => {
        const image = images[i];
        if (!image) return;
        context.clearRect(0, 0, canvas.width, canvas.height);
        context.drawImage(image, 0, 0, canvas.width, canvas.height);
        canvas.dataset['frame'] = String(i);
      };
      draw(0);

      const scope = gsap.context(() => {
        const state = { frame: 0 };
        const captions = gsap.utils.toArray<HTMLElement>('[data-caption]');
        const timeline = gsap.timeline({
          defaults: { ease: 'none' },
          scrollTrigger: { trigger: root, start: 'top top', end: 'bottom bottom', scrub: 0.5 },
        });
        timeline.to(state, { frame: FRAMES - 1, duration: 3, onUpdate: () => draw(Math.round(state.frame)) }, 0);
        timeline.fromTo('[data-row="1"]', { xPercent: 0 }, { xPercent: -30, duration: 3 }, 0);
        timeline.fromTo('[data-row="2"]', { xPercent: -30 }, { xPercent: 0, duration: 3 }, 0);
        timeline.fromTo('[data-glow]', { scale: 0.6, opacity: 0.2 }, { scale: 1.15, opacity: 0.7, duration: 3 }, 0);
        captions.forEach((caption, i) => {
          if (i > 0) timeline.fromTo(caption, { autoAlpha: 0, y: 40 }, { autoAlpha: 1, y: 0, duration: 0.25 }, i);
          if (i < captions.length - 1) timeline.to(caption, { autoAlpha: 0, y: -40, duration: 0.25 }, i + 0.75);
        });
      }, root);
      revert = () => scope.revert();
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
