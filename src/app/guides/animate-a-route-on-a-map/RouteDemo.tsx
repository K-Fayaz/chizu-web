export function RouteDemo() {
  return (
    <figure className="overflow-hidden rounded-2xl border border-ink/10 bg-white">
      <video
        controls
        playsInline
        preload="none"
        width={960}
        height={540}
        className="aspect-video w-full bg-ink"
        poster="/route/geneva-zurich.webp"
        src="/route/geneva-zurich.mp4"
        aria-label="Chizu route animation from Geneva to Zurich"
        aria-describedby="trip-description"
      />
      <figcaption id="trip-description" className="p-4 text-sm font-semibold">
        A red pickup drives around Lake Geneva and stops in Bern. A blue train
        follows the orange line northeast to Zurich. This silent clip shows the
        finished trip with the camera fixed.
      </figcaption>
    </figure>
  );
}
