import React from 'react';

const LOGOS = [
  { x: 14, y: 20, s: 9.6, r: -12, src: '/logos/kitchen.png', name: 'VR Media Kitchen channel logo', href: '/kitchen' },
  { x: 32, y: 12, s: 9.6, r: 6, src: '/logos/wellness.png', name: 'VR Wellness channel logo', href: '/wellness' },
  { x: 50, y: 15, s: 9.6, r: 0, src: '/logos/vrm.png', name: 'VR Media Network channel logo', href: '/network' },
  { x: 68, y: 12, s: 9.6, r: -6, src: '/logos/religious.png', name: 'VR Religious channel logo', href: '/religious' },
  { x: 86, y: 20, s: 9.6, r: 12, src: '/logos/shortstories.png', name: 'VR Short Stories channel logo', href: '/short-stories' },
];

// Keep in sync with the static copy in public/index.html (crawlable version).
const CHANNELS = [
  { name: 'VR Media Network', href: '/network', blurb: 'Cinema updates, celebrity interviews, travel vlogs and lifestyle content.' },
  { name: 'VR Media Kitchen', href: '/kitchen', blurb: 'Delicious recipes, cooking tutorials and culinary adventures for food lovers.' },
  { name: 'VR Wellness', href: '/wellness', blurb: 'Health, fitness and wellness content to help you live your best life.' },
  { name: 'VR Religious', href: '/religious', blurb: 'Spiritual content, religious teachings and faith-based discussions that inspire and uplift.' },
  { name: 'VR Short Stories', href: '/short-stories', blurb: 'Captivating short stories and creative narratives for story lovers.' },
];

function App() {
  return (
    <div className="min-h-screen bg-white text-black flex flex-col items-center px-4">
      <nav className="mt-8 flex items-center rounded-xl bg-neutral-200/80 px-3 py-2 text-sm font-medium">
        <img src="/VRM Logo PNG.png" alt="VR Media Network" className="h-6 w-6 object-contain" />
      </nav>

      <main className="flex w-full flex-col items-center">
        <h1
          className="mt-20 text-center text-5xl md:text-7xl font-bold tracking-tight"
          style={{ fontFamily: 'Georgia, "Times New Roman", serif' }}
        >
          Meet VR Media Network,
        </h1>
        <p className="mt-3 text-center text-base md:text-lg">
          VR Media Network is a media house network based in Chennai, Tamil Nadu, India. It runs YouTube channels in cinema and entertainment, food, faith, wellness and short stories. It is not related to virtual reality.
        </p>

        <div className="relative mt-6 w-full max-w-3xl select-none">
          <img src="/hero-lens.png" alt="VR Media Network camera lens graphic" className="w-full" />
          {LOGOS.map((l) => (
            <a
              key={l.href}
              href={l.href}
              className="absolute block"
              style={{
                left: `${l.x}%`,
                top: `${l.y}%`,
                width: `${l.s}%`,
                transform: `translate(-50%, -50%) rotate(${l.r}deg)`,
              }}
            >
              <img src={l.src} alt={l.name} className="w-full rounded-2xl bg-white shadow-lg transition-transform hover:scale-110" />
            </a>
          ))}
        </div>

        <section className="mt-16 w-full max-w-3xl" aria-labelledby="channels-heading">
          <h2 id="channels-heading" className="text-center text-2xl md:text-3xl font-bold">Our YouTube channels</h2>
          <ul className="mt-6 grid gap-4 md:grid-cols-2">
            {CHANNELS.map((c) => (
              <li key={c.href} className="rounded-xl bg-neutral-100 p-4">
                <h3 className="text-lg font-semibold">
                  <a href={c.href} className="underline">{c.name}</a>
                </h3>
                <p className="text-sm">{c.blurb}</p>
              </li>
            ))}
          </ul>
        </section>

        <section className="mt-16 w-full max-w-3xl" aria-labelledby="about-heading">
          <h2 id="about-heading" className="text-center text-2xl md:text-3xl font-bold">About VR Media Network</h2>
          <p className="mt-4 text-base">
            VR Media Network is a media house based in Chennai, Tamil Nadu, India. We run five YouTube channels, each focused on a different area: cinema and entertainment, food, faith, wellness and short stories. Every channel is linked from this website, vr-media.in.
          </p>
          <p className="mt-4 text-base">
            Viewers across Tamil Nadu and India can follow each channel on YouTube. VR Media Network is not related to virtual reality technology; the name refers only to this media brand. Company, press and brand information is on our <a href="/about" className="underline">About and press page</a>.
          </p>
        </section>
      </main>

      <footer className="mt-16 mb-8 text-center text-sm text-neutral-600">
        <p className="font-semibold text-black">VR Media Network</p>
        <address className="not-italic">Chennai, Tamil Nadu, India</address>
        <p>
          <a href="/about" className="underline">About and press</a>
        </p>
      </footer>
    </div>
  );
}

export default App;
