export default function AnimatedBackground() {
  return (
    <div className="fixed inset-0 z-0">
      {/* Animated gradient */}
      <div className="absolute inset-0 animated-gradient" />

      {/* Noise texture overlay */}
      <div className="absolute inset-0 noise-overlay" />

      {/* Vignette */}
      <div
        className="absolute inset-0"
        style={{
          background: 'radial-gradient(ellipse at center, transparent 0%, rgba(26,5,5,0.4) 70%, rgba(26,5,5,0.8) 100%)',
        }}
      />
    </div>
  );
}
