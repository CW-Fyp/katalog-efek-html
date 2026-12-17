import { motion } from 'framer-motion';
import { ShoppingBag, Users, DollarSign, ArrowUpRight } from 'lucide-react';

const StatsCard = ({ title, value, change, icon: Icon, gradient }) => {
  return (
    <motion.div whileHover={{ y: -5 }} className="rounded-2xl border border-white/10 bg-white/5 p-6">
      <div className="flex items-center justify-between">
        <div>
          <p className="text-sm text-white/60">{title}</p>
          <h2 className="text-2xl font-bold text-white">{value}</h2>
          <p className="flex items-center gap-1 text-sm text-emerald-400">
            <ArrowUpRight size={16} /> {change}%
          </p>
        </div>
        <div className={`rounded-2xl p-3 bg-gradient-to-br ${gradient}`}>
          <Icon size={20} />
        </div>
      </div>
    </motion.div>
  );
};

export default function Demo() {
  return (
    <div className="grid gap-4 bg-zinc-950 p-6 sm:grid-cols-3">
      <StatsCard title="Pesanan" value="1,284" change={12} icon={ShoppingBag} gradient="from-lime-400 to-green-600" />
      <StatsCard title="Pelanggan" value="842" change={8} icon={Users} gradient="from-sky-400 to-indigo-600" />
      <StatsCard title="Jualan" value="RM 48k" change={21} icon={DollarSign} gradient="from-amber-400 to-orange-600" />
    </div>
  );
}