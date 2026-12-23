import { ArrowRight } from 'lucide-react';

export function FinalCTA() {
  return <section className="py-20 px-6 bg-[#E8F5E6]"><div className="max-w-4xl mx-auto text-center"><p className="text-[#008A05] font-semibold text-sm uppercase tracking-wider mb-3">Ready when you are</p><h2 className="font-display text-4xl md:text-5xl font-bold text-[#17251A] mb-5">Bring your e-commerce operations together.</h2><p className="text-[#5B695D] text-lg max-w-2xl mx-auto mb-8">Try DILIVALY for 7 days and explore checkout, CRM tools, performance insights, and delivery marketplace access.</p><a href="#pricing" className="inline-flex items-center gap-2 bg-[#00C805] text-[#102014] px-8 py-4 rounded-full font-semibold hover:bg-[#00b905]">Start free trial <ArrowRight size={18}/></a><p className="text-sm text-[#647267] mt-4">Payment is required after the 7-day trial.</p></div></section>;
}
