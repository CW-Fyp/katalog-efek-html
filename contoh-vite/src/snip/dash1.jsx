export function GlowCard({ title, value, note }) {
  return (
    <div className="rounded-[22px] p-[2px] animate-[spin-angle_4s_linear_infinite]"
         style={{ background: 'conic-gradient(from var(--a), #a3e635, #0b0d10 30%, #38bdf8 60%, #0b0d10 80%, #a3e635)' }}>
      <div className="rounded-[20px] bg-[#12161b] p-5">
        <p className="text-white/50">{title}</p>
        <h2 className="text-4xl font-bold text-white">{value}</h2>
        <small className="text-emerald-400">{note}</small>
      </div>
    </div>
  );
}
export default GlowCard;