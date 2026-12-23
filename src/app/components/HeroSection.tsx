import { motion } from 'motion/react';
import { ArrowRight, ChartNoAxesCombined, ClipboardList, Truck } from 'lucide-react';

export function HeroSection() {
  return (
    <section className="min-h-[760px] flex items-center px-6 md:px-10 pt-28 pb-16 relative overflow-hidden bg-[#F7FAF6]">
      <div className="absolute -top-32 -right-24 w-[600px] h-[600px] rounded-full bg-[#00C805]/10 blur-3xl" />
      <div className="max-w-[1180px] mx-auto w-full grid md:grid-cols-2 gap-12 items-center relative z-10">
        <motion.div initial={{ opacity: 0, x: -30 }} animate={{ opacity: 1, x: 0 }} transition={{ duration: 0.6 }}>
          <h1 className="font-display text-5xl md:text-6xl lg:text-7xl font-bold text-[#142218] mb-6 leading-[1.06]">Sell Smarter,<br /><span className="text-[#00A805]">Manage Better,</span><br />Deliver Faster.</h1>
          <p className="font-body text-[#536357] text-lg mb-8 leading-relaxed max-w-xl">Run your online business from one workspace: manage orders, products and customers, build checkout forms, see performance, and access a delivery marketplace.</p>
          <div className="flex flex-col sm:flex-row gap-4">
            <a href="#pricing" className="inline-flex justify-center items-center gap-2 font-body bg-[#00C805] text-[#102014] px-7 py-4 rounded-full font-semibold hover:bg-[#00b905] transition-colors">Start free trial <ArrowRight size={18} /></a>
            <a href="#how-it-works" className="inline-flex justify-center items-center font-body border border-[#B9C9BA] text-[#203624] px-7 py-4 rounded-full font-semibold hover:bg-white transition-colors">Explore the workflow</a>
          </div>
          <p className="font-body text-[#637267] text-sm mt-5">7 days free on every plan · Payment required after the trial</p>
        </motion.div>
        <motion.div className="relative" initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6, delay: 0.15 }}>
          <div className="rounded-[28px] bg-white border border-[#E1E9E1] shadow-[0_24px_80px_rgba(24,60,28,0.12)] p-5 sm:p-7">
            <div className="flex justify-between items-center border-b border-[#EDF1ED] pb-5 mb-5"><div><p className="text-xs text-[#718074]">BUSINESS OVERVIEW</p><h2 className="text-xl font-semibold mt-1">Your operations</h2></div><span className="w-3 h-3 rounded-full bg-[#00C805]" /></div>
            <div className="grid grid-cols-3 gap-3 mb-5">{[{ label: 'Orders', value: 'Manage' }, { label: 'Checkout', value: 'Create' }, { label: 'Insights', value: 'Review' }].map((item) => <div key={item.label} className="rounded-2xl bg-[#F5F9F4] p-3 sm:p-4"><p className="text-xs text-[#718074]">{item.label}</p><p className="font-semibold mt-2 text-sm sm:text-base">{item.value}</p></div>)}</div>
            <div className="rounded-2xl bg-[#F5F9F4] p-4 sm:p-5"><div className="flex justify-between mb-5"><div><p className="text-sm font-semibold">Order activity</p><p className="text-xs text-[#718074] mt-1">A clearer view of your business</p></div><ChartNoAxesCombined className="text-[#00A805]" /></div><div className="flex items-end gap-2 h-24">{[40,58,46,75,55,88,68,95,72,84,60,100].map((h,i)=><div key={i} className="flex-1 rounded-t bg-[#00C805]/70" style={{height:`${h}%`}} />)}</div></div>
            <div className="flex flex-wrap gap-2 mt-4"><span className="inline-flex items-center gap-1.5 rounded-full bg-[#EAF7E9] px-3 py-2 text-xs text-[#276D2B]"><ClipboardList size={14}/> CRM workspace</span><span className="inline-flex items-center gap-1.5 rounded-full bg-[#EAF7E9] px-3 py-2 text-xs text-[#276D2B]"><Truck size={14}/> Delivery marketplace</span></div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
