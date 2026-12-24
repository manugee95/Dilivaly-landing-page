import { useState } from 'react';
import { Check } from 'lucide-react';

const plans = [
  { name: 'Starter', monthly: '₦7,000', yearly: '₦45,000', integrations: '1 website integration', forms: '5 checkout forms', orders: '100 order submissions', support: '24/7 support' },
  { name: 'Professional', monthly: '₦12,500', yearly: '₦85,000', integrations: '5 website integrations', forms: '25 checkout forms', orders: '1,000 order submissions', support: '24/7 support', popular: true },
  { name: 'Premium', monthly: '₦17,500', yearly: '₦120,000', integrations: '10 website integrations', forms: 'Unlimited checkout forms', orders: 'Unlimited order submissions', support: '24/7 high-priority support' },
];

export function Pricing() {
  const [yearly, setYearly] = useState(false);
  return <section id="pricing" className="py-20 px-6 bg-white"><div className="max-w-[1180px] mx-auto"><div className="text-center mb-10"><p className="text-[#008A05] font-semibold text-sm uppercase tracking-wider mb-3">Straightforward plans</p><h2 className="font-display text-4xl md:text-5xl font-bold text-[#17251A] mb-4">Choose how you grow</h2><p className="text-[#5B695D] text-lg">Every plan starts with a 7-day free trial. Payment is required after the trial.</p></div>
    <div className="flex items-center justify-center gap-3 mb-10"><span className={!yearly?'font-semibold text-[#17251A]':'text-[#718074]'}>Monthly</span><button type="button" role="switch" aria-checked={yearly} aria-label="Annual billing" onClick={()=>setYearly(!yearly)} className={`w-12 h-7 rounded-full p-1 transition-colors ${yearly?'bg-[#00C805]':'bg-[#C9D5CA]'}`}><span className={`block w-5 h-5 bg-white rounded-full shadow transition-transform ${yearly?'translate-x-5':''}`}/></button><span className={yearly?'font-semibold text-[#17251A]':'text-[#718074]'}>Yearly</span><span className="text-xs font-medium rounded-full bg-[#E7F7E6] text-[#187A20] px-2.5 py-1">Save with yearly</span></div>
    <div className="grid md:grid-cols-3 gap-5 items-stretch">{plans.map(plan=><article key={plan.name} className={`rounded-2xl p-6 md:p-7 flex flex-col border ${plan.popular?'border-[#00B50A] shadow-[0_12px_40px_rgba(0,160,8,0.12)]':'border-[#E1EAE0] bg-[#FBFCFA]'}`}>
      <div className="flex justify-between items-center"><h3 className="text-xl font-bold text-[#17251A]">{plan.name}</h3>{plan.popular&&<span className="text-xs text-[#187A20] bg-[#E7F7E6] px-3 py-1 rounded-full font-semibold">Popular</span>}</div><p className="text-sm text-[#627064] mt-2">7-day free trial</p><p className="mt-5 mb-1"><span className="text-4xl font-bold text-[#17251A]">{yearly?plan.yearly:plan.monthly}</span><span className="text-sm text-[#627064]">/{yearly?'year':'month'}</span></p><p className="text-xs text-[#627064] mb-6">Payment required after the trial</p>
      <ul className="space-y-3 mb-7 flex-1">{[plan.orders,plan.integrations,plan.forms,'Delivery marketplace access',plan.support].map(item=><li key={item} className="flex gap-2.5 text-sm text-[#435247]"><Check size={18} className="text-[#009B05] shrink-0"/><span>{item}</span></li>)}</ul><a href="/" className={`block text-center rounded-full py-3 px-5 font-semibold ${plan.popular?'bg-[#00C805] text-[#102014] hover:bg-[#00b905]':'border border-[#AFC2B0] text-[#203624] hover:bg-[#F1F7F0]'}`}>Start free trial</a>
    </article>)}</div></div></section>;
}
