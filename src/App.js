import React from 'react';

function App() {
  return (
    <div className="min-h-screen bg-white text-black flex flex-col items-center px-4">
      <nav className="mt-8 flex items-center gap-5 rounded-xl bg-neutral-200/80 px-4 py-2 text-sm font-medium">
        <img src="/VRM Logo PNG.png" alt="VR Media Network" className="h-6 w-6 object-contain" />
        <a href="#about" className="hover:opacity-70">About</a>
        <a href="#pricing" className="hover:opacity-70">Pricing</a>
        <a href="#news" className="hover:opacity-70">News</a>
      </nav>

      <h1
        className="mt-20 text-center text-5xl md:text-7xl font-bold tracking-tight"
        style={{ fontFamily: 'Georgia, "Times New Roman", serif' }}
      >
        Meet VR Media Network,
      </h1>
      <p className="mt-3 text-center text-base md:text-lg">
        and discover connections you didn’t know existed.
      </p>
      <a
        href="#download"
        className="mt-6 rounded-xl bg-black px-6 py-3 text-white font-medium shadow-md hover:bg-neutral-800"
      >
        Download
      </a>

      <img
        src="/hero-lens.png"
        alt="Camera lens with app icons"
        className="mt-6 w-full max-w-3xl select-none"
      />
    </div>
  );
}

export default App;
