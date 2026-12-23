import { useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { Plus, Minus } from 'lucide-react';

const questions = [
  { question: 'How does the free trial work?', answer: 'Every plan includes a 7-day free trial so you can explore the vendor workspace. Payment is required after the trial to continue on your selected plan.' },
  { question: 'How does billing work?', answer: 'Choose monthly or yearly billing with the toggle in pricing. The displayed plan price is for the selected billing period, and payment is required after your 7-day trial.' },
  { question: 'Can I connect my website?', answer: 'Yes. Plans include website integrations: 1 on Starter, 5 on Professional, and 10 on Premium. You can also create hosted checkout forms.' },
  { question: 'How do checkout forms work?', answer: 'Create a checkout form for your product and use it on a connected website or share its hosted checkout link. Submitted orders can be received and managed in your CRM.' },
  { question: 'What does delivery marketplace access include?', answer: 'Every plan includes access to the integrated delivery marketplace, where you can coordinate delivery for customer orders.' },
];

export function FAQ() {
  const [open, setOpen] = useState<number | null>(0);
  return <section id="faq" className="py-20 px-6 bg-[#F1F7F0] scroll-mt-20"><div className="max-w-[1180px] mx-auto"><div className="text-center mb-12"><h2 className="font-display text-4xl md:text-5xl font-bold text-[#17251A] mb-4">Got Questions? We've Got <span className="text-[#00A805]">Answers</span></h2><p className="font-body text-[#5B695D] text-lg">Helpful details about using DILIVALY for your e-commerce business.</p></div><div className="grid md:grid-cols-2 gap-5">{questions.map((item,index)=><motion.article key={item.question} className={`p-5 md:p-6 rounded-2xl bg-white border transition-colors ${open===index?'border-[#A7D7A5]':'border-[#DFE9DE]'}`} initial={{opacity:0,y:15}} whileInView={{opacity:1,y:0}} viewport={{once:true}} transition={{delay:index*.05}}><button type="button" aria-expanded={open===index} onClick={()=>setOpen(open===index?null:index)} className="w-full flex items-start justify-between gap-4 text-left"><span className="font-body text-[#17251A] font-semibold text-lg">{item.question}</span><span className="flex-shrink-0 w-7 h-7 rounded-full bg-[#E7F7E6] flex items-center justify-center text-[#008A05]">{open===index?<Minus size={16}/>:<Plus size={16}/>}</span></button><AnimatePresence initial={false}>{open===index&&<motion.div initial={{height:0,opacity:0}} animate={{height:'auto',opacity:1}} exit={{height:0,opacity:0}} className="overflow-hidden"><p className="font-body text-[#5B695D] mt-4 leading-relaxed border-l-2 border-[#00C805] pl-4">{item.answer}</p></motion.div>}</AnimatePresence></motion.article>)}</div></div></section>;
}
