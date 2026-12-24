import { useState } from 'react';
import { Menu, X } from 'lucide-react';

const links = [{ id: 'how-it-works', label: 'How it works' }, { id: 'features', label: 'Features' }, { id: 'pricing', label: 'Pricing' }, { id: 'faq', label: 'FAQ' }];

export function Navigation() {
  const [open, setOpen] = useState(false);
  return <nav className="fixed top-0 inset-x-0 z-50 bg-[#F7FAF6]/90 backdrop-blur-md border-b border-[#E7EEE6]">
    <div className="max-w-[1180px] mx-auto px-5 h-[72px] flex items-center justify-between">
      <a href="#top" aria-label="DILIVALY home"><img src="/Dilivaly-logo-2.png" alt="DILIVALY" className="h-9 w-auto" /></a>
      <div className="hidden md:flex items-center gap-7">{links.map(link => <a key={link.id} href={`#${link.id}`} className="text-sm text-[#4D5D50] hover:text-[#008A05]">{link.label}</a>)}<a href="/become-an-agent" className="text-sm font-medium text-[#187A20] hover:text-[#005F05]">Become an agent</a></div>
      <div className="hidden md:flex items-center gap-4"><a href="/login" className="text-sm font-medium text-[#4D5D50] hover:text-[#008A05]">Sign in</a><a href="#pricing" className="inline-flex bg-[#00C805] text-[#102014] px-5 py-2.5 rounded-full font-semibold text-sm hover:bg-[#00b905]">Start free trial</a></div>
      <button className="md:hidden text-[#203624] p-2" aria-label={open ? 'Close navigation menu' : 'Open navigation menu'} aria-expanded={open} onClick={() => setOpen(!open)}>{open ? <X /> : <Menu />}</button>
    </div>
    {open && <div className="md:hidden border-t border-[#E7EEE6] bg-[#F7FAF6] p-5 flex flex-col gap-4">{links.map(link => <a key={link.id} href={`#${link.id}`} onClick={() => setOpen(false)} className="text-[#4D5D50]">{link.label}</a>)}<a href="/become-an-agent" onClick={() => setOpen(false)} className="text-[#187A20] font-medium">Become an agent</a><a href="/login" onClick={() => setOpen(false)} className="text-[#4D5D50] font-medium">Sign in</a><a href="#pricing" onClick={() => setOpen(false)} className="bg-[#00C805] text-center text-[#102014] px-5 py-3 rounded-full font-semibold">Start free trial</a></div>}
  </nav>;
}
