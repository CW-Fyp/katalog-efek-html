export function Heatmap({ cells }) {
  return (
    <div className="grid grid-cols-[repeat(24,1fr)] gap-1">
      {cells.map((v, i) => (
        <div key={i} style={{ opacity: v }}
             className="aspect-square rounded bg-lime-400 transition-transform hover:z-10 hover:scale-150" />
      ))}
    </div>
  );
}

const cells = Array.from({ length: 72 }, (_, i) => 0.15 + ((i * 37) % 85) / 100);

export default function Demo() {
  return <div className="bg-zinc-950 p-6"><Heatmap cells={cells} /></div>;
}