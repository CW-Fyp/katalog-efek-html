export function Gauge({ value }) {
  return (
    <div className="grid size-[150px] place-items-center rounded-full transition-[--v] duration-1000"
         style={{ '--v': value, background: 'conic-gradient(#a3e635 calc(var(--v)*1%), #ffffff14 0)' }}>
      <div className="grid size-[118px] place-content-center rounded-full bg-[#0b0d10] text-center">
        <b className="text-4xl">{value}</b>
        <small className="text-white/50">% tepat masa</small>
      </div>
    </div>
  );
}
export default Gauge;