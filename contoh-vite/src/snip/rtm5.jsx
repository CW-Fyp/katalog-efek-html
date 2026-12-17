const varian = {
  utama: 'bg-teal-700 text-white hover:bg-teal-800',
  sekunder: 'border-2 border-teal-700 text-teal-700 hover:bg-teal-50',
  bahaya: 'bg-red-700 text-white hover:bg-red-800',
};
const saiz = { sm: 'px-2.5 py-1 text-xs', md: 'px-4 py-2', lg: 'px-6 py-3 text-base' };

export function Butang({ v = 'utama', s = 'md', ...props }) {
  return <button {...props}
    className={`rounded-xl font-semibold transition ${varian[v]} ${saiz[s]}`} />;
}

// <Butang v="bahaya" s="lg">Padam</Butang>
export default Butang;