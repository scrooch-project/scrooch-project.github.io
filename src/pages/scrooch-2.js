import React from 'react';

export default function Scrooch2() {
  return (
    <main style={{ padding: '24px', maxWidth: '1400px', margin: 'auto' }}>
      <h1>Scrooch 2</h1>
      <p>The classic Scratch 2 experience, recreated.</p>

      <h2>Scratch 2 Editor</h2>
      <iframe
        src="https://scratch2.cattymod.app/editor"
        title="Scrooch 2 Scratch Editor"
        width="100%"
        height="750"
        style={{
          border: 'none',
          borderRadius: '12px',
        }}
        allowFullScreen
      />

      <h2 style={{ marginTop: '32px' }}>SWF Converter</h2>
      <iframe
        src="/scrooch-2/converter.html"
        title="Scrooch 2 Converter"
        width="100%"
        height="600"
        style={{
          border: 'none',
          borderRadius: '12px',
        }}
      />
    </main>
  );
}
