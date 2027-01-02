/** The cover picture, full screen and faint (30%), behind a landing screen. Its logo is at the top centre, so that part always shows, on phones too. */
export default function LandingBackdrop({ src }: { src: string }) {
  return (
    <div aria-hidden className="pointer-events-none fixed inset-0 -z-10 overflow-hidden bg-background">
      <img src={src} alt="" className="h-full w-full object-cover object-top opacity-30" />
    </div>
  );
}
