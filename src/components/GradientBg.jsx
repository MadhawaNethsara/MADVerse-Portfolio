export function GradientBg() {
  return (
    <div
      className="pointer-events-none fixed inset-0 -z-10 overflow-hidden"
      aria-hidden
    >
      <div className="absolute -left-1/4 top-[-10%] h-[42rem] w-[42rem] rounded-full bg-brand/25 blur-[120px]" />
      <div className="absolute -right-1/4 top-1/3 h-[36rem] w-[36rem] rounded-full bg-accent/20 blur-[100px]" />
      <div className="absolute bottom-[-20%] left-1/3 h-[28rem] w-[28rem] rounded-full bg-violet-600/15 blur-[90px]" />
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_80%_50%_at_50%_-20%,rgba(124,58,237,0.18),transparent)]" />
    </div>
  )
}
