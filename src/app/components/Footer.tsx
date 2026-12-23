import { Facebook, Instagram, Linkedin, Twitter } from 'lucide-react';

export function Footer() {
  return <footer className="bg-white border-t border-[#E1EAE0] py-10 px-6"><div className="max-w-[1180px] mx-auto flex flex-col md:flex-row justify-between gap-8"><div><img src="/Dilivaly-logo-2.png" alt="DILIVALY" className="h-9 w-auto mb-3"/></div><div className="flex gap-3">{[{Icon:Twitter,url:'#',label:'Twitter'},{Icon:Facebook,url:'https://web.facebook.com/profile.php?id=61590064583428',label:'Facebook'},{Icon:Instagram,url:'#',label:'Instagram'},{Icon:Linkedin,url:'https://www.linkedin.com/company/dilivaly',label:'LinkedIn'}].map(({Icon,url,label})=><a key={label} href={url} aria-label={label} className="w-10 h-10 rounded-full bg-[#EAF7E9] text-[#188321] flex items-center justify-center hover:bg-[#DDF1DC]"><Icon size={18}/></a>)}</div><div className="text-sm text-[#718074]">© {new Date().getFullYear()} DILIVALY. All rights reserved.</div></div></footer>;
}
