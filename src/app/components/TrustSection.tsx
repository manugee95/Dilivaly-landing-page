import { Bell, CreditCard, Globe2, MessageCircle, Package, Users } from 'lucide-react';

const features = [
  { icon: Package, title: 'Orders and products', detail: 'Organise products, follow incoming orders, and manage order details through your CRM.' },
  { icon: Users, title: 'Customer management', detail: 'Keep customer information alongside the orders and conversations it relates to.' },
  { icon: Globe2, title: 'Forms and integrations', detail: 'Create hosted checkout forms and connect your website to your order workflow.' },
  { icon: Bell, title: 'WhatsApp Business updates', detail: 'Send order notifications through your connected WhatsApp Business account.' },
  { icon: CreditCard, title: 'Payment visibility', detail: 'Review payment and transaction activity alongside your business operations.' },
  { icon: MessageCircle, title: 'Delivery marketplace', detail: 'Access marketplace options to coordinate delivery for your orders.' },
];

export function TrustSection() {
  return <section id="features" className="py-20 px-6 bg-[#F1F7F0]"><div className="max-w-[1180px] mx-auto"><div className="text-center mb-12"><p className="text-[#008A05] font-semibold text-sm uppercase tracking-wider mb-3">One connected workspace</p><h2 className="font-display text-4xl md:text-5xl font-bold text-[#17251A] mb-4">Tools for your whole operation</h2><p className="text-[#5B695D] text-lg max-w-2xl mx-auto">CRM tools and an integrated delivery marketplace support the work behind every online order.</p></div><div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">{features.map(({icon:Icon,title,detail})=><article key={title} className="p-6 rounded-2xl bg-white border border-[#E1EAE0]"><div className="w-11 h-11 rounded-xl bg-[#E7F7E6] flex items-center justify-center mb-4"><Icon className="text-[#009B05]" size={22}/></div><h3 className="font-semibold text-[#17251A] text-lg mb-2">{title}</h3><p className="text-sm leading-relaxed text-[#5B695D]">{detail}</p></article>)}</div></div></section>;
}
