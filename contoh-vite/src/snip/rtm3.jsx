export function KadProduk({ nama, nota, harga, ikon, baharu }) {
  return (
    <article className="w-[270px] overflow-hidden rounded-2xl border border-zinc-200 transition hover:-translate-y-1 hover:shadow-xl">
      <div className="grid h-30 place-items-center bg-gradient-to-br from-teal-100 to-orange-200 text-5xl">{ikon}</div>
      <div className="p-3.5">
        {baharu && <span className="rounded-full bg-orange-100 px-2 py-0.5 text-[11px] font-bold text-orange-800">Baharu</span>}
        <h3 className="mt-2 font-bold">{nama}</h3>
        <p className="mb-2.5 text-zinc-500">{nota}</p>
        <div className="flex items-center justify-between">
          <b>RM {harga}</b>
          <button className="rounded-xl bg-teal-700 px-4 py-2 font-semibold text-white hover:bg-teal-800">Tambah</button>
        </div>
      </div>
    </article>
  );
}
export default KadProduk;