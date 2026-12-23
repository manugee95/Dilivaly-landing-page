import { motion } from 'motion/react';
import { ClipboardList, Link2, ChartNoAxesCombined, Truck } from 'lucide-react';

const steps = [
  { icon: Link2, title: 'Set up your checkout', description: 'Create checkout forms for your products and connect your website or share a hosted checkout link.' },
  { icon: ClipboardList, title: 'Manage every order', description: 'Receive orders in your CRM, then keep product and customer details organised in one workspace.' },
  { icon: ChartNoAxesCombined, title: 'Review performance', description: 'Use checkout analytics and payment and transaction visibility to understand business activity.' },
  { icon: Truck, title: 'Coordinate delivery', description: 'Access the integrated delivery marketplace to arrange delivery for your customer orders.' },
];

export function HowItWorksVendor() {
  return <section className="py-20 px-6 bg-white">
    <div className="max-w-[1180px] mx-auto">
      <div className="text-center mb-12"><p className="text-[#008A05] font-semibold text-sm uppercase tracking-wider mb-3">Your vendor workflow</p><h2 className="font-display text-4xl md:text-5xl font-bold text-[#17251A] mb-4">From checkout to delivery</h2><p className="text-[#5B695D] text-lg max-w-2xl mx-auto">Keep the day-to-day work of your e-commerce business moving in one place.</p></div>
      <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5">{steps.map((step, i) => <motion.article key={step.title} className="p-6 rounded-2xl bg-[#F7FAF6] border border-[#E5EDE4]" initial={{opacity:0,y:16}} whileInView={{opacity:1,y:0}} viewport={{once:true}} transition={{delay:i*.08}}><div className="w-12 h-12 rounded-xl bg-[#E7F7E6] flex items-center justify-center mb-5"><step.icon className="text-[#009B05]" size={23}/></div><p className="text-xs text-[#008A05] font-semibold mb-2">0{i+1}</p><h3 className="font-semibold text-lg text-[#17251A] mb-2">{step.title}</h3><p className="text-sm text-[#5B695D] leading-relaxed">{step.description}</p></motion.article>)}</div>
    </div>
  </section>;
}
