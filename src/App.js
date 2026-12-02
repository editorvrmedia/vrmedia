import React from 'react';

const LOGOS = [
  { x: 7.52, y: 21.83, s: 9.82, r: -15, src: '/logos/kitchen.png', href: 'https://www.youtube.com/@vrmediakitchenchannel' },
  { x: 19.15, y: 11.17, s: 9.21, r: 5, src: '/logos/wellness.png', href: 'https://www.youtube.com/@vrwellnesschannel' },
  { x: 34.79, y: 18.50, s: 9.94, r: -10, src: '/logos/religious.png', href: 'https://www.youtube.com/@vrmediareligious' },
  { x: 52.85, y: 14.83, s: 9.21, r: 0, src: '/logos/vrm.png', href: 'https://www.youtube.com/@VRMediaNetwork.Official' },
  { x: 68.24, y: 21.50, s: 9.70, r: 12, src: '/logos/shortstories.png', href: 'https://www.youtube.com/@vrshortstories' },
  { x: 79.15, y: 10.00, s: 9.21, r: -5, src: '/logos/wellness.png', href: 'https://www.youtube.com/@vrwellnesschannel' },
  { x: 92.12, y: 21.83, s: 9.45, r: 12, src: '/logos/kitchen.png', href: 'https://www.youtube.com/@vrmediakitchenchannel' },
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
            <img src={l.src} alt="" className="w-full rounded-2xl bg-white shadow-lg transition-transform hover:scale-110" />
          </a>
        ))}
      </div>
    </div>
  );
}

export default App;
