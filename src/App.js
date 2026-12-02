import React from 'react';

const LOGOS = [
  { x: 9.7, y: 20.0, s: 10.3, r: -12, src: '/logos/kitchen.png', href: 'https://www.youtube.com/@vrmediakitchenchannel' },
  { x: 34.9, y: 18.3, s: 11.5, r: -6, src: '/logos/religious.png', href: 'https://www.youtube.com/@vrmediareligious' },
  { x: 53.0, y: 13.7, s: 12.7, r: 0, src: '/logos/vrm.png', href: 'https://www.youtube.com/@VRMediaNetwork.Official' },
  { x: 68.2, y: 20.0, s: 11.5, r: 8, src: '/logos/shortstories.png', href: 'https://www.youtube.com/@vrshortstories' },
  { x: 90.9, y: 20.0, s: 10.3, r: 10, src: '/logos/wellness.png', href: 'https://www.youtube.com/@vrwellnesschannel' },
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
