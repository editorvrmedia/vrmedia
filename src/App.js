import React from 'react';

const LOGOS = [
  { x: 14, y: 20, s: 9.6, r: -12, src: '/logos/kitchen.png', name: 'VR Media Kitchen channel logo', href: '/kitchen' },
  { x: 32, y: 12, s: 9.6, r: 6, src: '/logos/wellness.png', name: 'VR Wellness channel logo', href: '/wellness' },
  { x: 50, y: 15, s: 9.6, r: 0, src: '/logos/vrm.png', name: 'VR Media Network channel logo', href: '/network' },
  { x: 68, y: 12, s: 9.6, r: -6, src: '/logos/religious.png', name: 'VR Religious channel logo', href: '/religious' },
  { x: 86, y: 20, s: 9.6, r: 12, src: '/logos/shortstories.png', name: 'VR Short Stories channel logo', href: '/short-stories' },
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
      </main>
    </div>
  );
}

export default App;
