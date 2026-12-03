import React from 'react';

const LOGOS = [
  { x: 14, y: 20, s: 9.6, r: -12, src: '/logos/kitchen.png', name: 'VR Media Kitchen', href: 'https://www.youtube.com/@vrmediakitchenchannel' },
  { x: 32, y: 12, s: 9.6, r: 6, src: '/logos/wellness.png', name: 'VR Wellness', href: 'https://www.youtube.com/@vrwellnesschannel' },
  { x: 50, y: 15, s: 9.6, r: 0, src: '/logos/vrm.png', name: 'VR Media Network', href: 'https://www.youtube.com/@VRMediaNetwork.Official' },
  { x: 68, y: 12, s: 9.6, r: -6, src: '/logos/religious.png', name: 'VR Religious', href: 'https://www.youtube.com/@vrmediareligious' },
  { x: 86, y: 20, s: 9.6, r: 12, src: '/logos/shortstories.png', name: 'VR Short Stories', href: 'https://www.youtube.com/@vrshortstories' },
];

function App() {
  return (
    <div className="min-h-screen bg-white text-black flex flex-col items-center px-4">
      <nav className="mt-8 flex items-center rounded-xl bg-neutral-200/80 px-3 py-2 text-sm font-medium">
        <img src="/VRM Logo PNG.png" alt="VR Media Network" className="h-6 w-6 object-contain" />
      </nav>

      <h1
        className="mt-20 text-center text-5xl md:text-7xl font-bold tracking-tight"
        style={{ fontFamily: 'Georgia, "Times New Roman", serif' }}
      >
        Meet VR Media Network,
      </h1>
      <p className="mt-3 text-center text-base md:text-lg">
        stories, food, faith and wellness — media made for every moment.
      </p>

      <div className="relative mt-6 w-full max-w-3xl select-none">
        <img src="/hero-lens.png" alt="Camera lens" className="w-full" />
        {LOGOS.map((l, i) => (
          <a
            key={i}
            href={l.href}
            target="_blank"
            rel="noopener noreferrer"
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

      <ul className="mt-6 mb-12 flex flex-wrap justify-center gap-x-6 gap-y-2 text-sm md:text-base font-medium">
        {LOGOS.map((l) => (
          <li key={l.href}>
            <a href={l.href} target="_blank" rel="noopener noreferrer" className="underline-offset-4 hover:underline">
              {l.name}
            </a>
          </li>
        ))}
      </ul>
    </div>
  );
}

export default App;
