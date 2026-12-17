export function Grid() {
  return (
    <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-2 lg:grid-cols-4">
      {[1, 2, 3, 4].map(n => (
        <div key={n} className="rounded-xl bg-teal-100 p-5 text-center font-bold text-teal-800">{n}</div>
      ))}
    </div>
  );
}
export default Grid;