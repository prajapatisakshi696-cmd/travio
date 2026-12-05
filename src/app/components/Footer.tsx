"use client";

import Link from "next/link";
import { ArrowRight, ArrowUp, ChevronRight, Mail, Plane } from "lucide-react";
import { FaGithub, FaInstagram, FaLinkedinIn, FaXTwitter, FaYoutube } from "react-icons/fa6";

const quickLinks = [
  { label: "Home", href: "/landing" },
  { label: "Explore Trips", href: "/explore" },
  { label: "My Trips", href: "/my-trips" },
  { label: "Community", href: "/community" },
  { label: "About Travio", href: "/landing#about" },
];

const resources = [
  { label: "Travel Tips", href: "/community" },
  { label: "Destination Guide", href: "/explore" },
  { label: "FAQ & Support", href: "/support" },
  { label: "Contact", href: "/support" },
  { label: "Plan a trip", href: "/user-profile/plan-trip" },
];

const socials = [
  { label: "GitHub", href: "https://github.com", Icon: FaGithub },
  { label: "X", href: "https://x.com", Icon: FaXTwitter },
  { label: "Instagram", href: "https://instagram.com", Icon: FaInstagram },
  { label: "LinkedIn", href: "https://linkedin.com", Icon: FaLinkedinIn },
  { label: "YouTube", href: "https://youtube.com", Icon: FaYoutube },
];

export default function Footer() {
  return (
    <footer className="relative isolate overflow-hidden border-t-4 border-teal-500 bg-[#071827] text-white">
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 -z-10 overflow-hidden">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_78%_24%,rgba(22,105,130,.20),transparent_36%),radial-gradient(ellipse_at_10%_95%,rgba(12,124,135,.17),transparent_28%)]" />
        <svg className="absolute right-[-4%] top-8 hidden h-60 w-[60%] opacity-[0.08] md:block" viewBox="0 0 900 300" fill="none">
          <path d="m89 88 28-16 34 4 12 18 32 4 6 17 26 8 8 25-18 14-24-8-12 21-26-4-12-22-21-5-14-29-28-5-16-22Zm178 105 22-25 30 9 15 20 30 6 18 31-13 28-33-3-19-19-25-2-12-19-18-4-16-22Zm170-125 42-22 38 11 26-5 30 13 29-5 23 12 31-6 27 11 48-7 29 12 3 20-33 11-35-5-20 16-30-3-26 18-32-4-23 17-25-9-29 14-27-8-7-24-33-9-10-22-37-6-19-23Zm149 123 31-12 33 8 20 21-10 19-29 9-28-15-20-2-14-15 17-13Z" fill="currentColor" />
          <path d="M26 151c136-82 259 54 382-16 131-75 237-108 416-54" stroke="currentColor" strokeWidth="2" strokeDasharray="5 9" />
        </svg>
        <Plane aria-hidden="true" className="absolute right-[8%] top-16 hidden rotate-12 text-teal-400/40 md:block" size={25}/>
        <div className="absolute -bottom-24 left-0 flex items-end gap-2 text-teal-600/10" aria-hidden="true"><span className="h-24 w-16 rounded-t-full border-x-8 border-t-8 border-current"/><span className="h-16 w-20 border-x-8 border-t-8 border-current"/><span className="h-28 w-12 border-x-8 border-t-8 border-current"/><span className="h-20 w-24 border-x-8 border-t-8 border-current"/></div>
      </div>

      <div className="relative mx-auto grid max-w-7xl gap-10 px-6 pb-14 pt-14 sm:px-8 md:grid-cols-2 lg:grid-cols-[1.35fr_.8fr_.9fr_1fr] lg:gap-12 lg:pb-16 lg:pt-16">
        <div>
          <Link href="/landing" className="inline-flex items-center gap-2 text-3xl font-extrabold tracking-tight text-white"><Plane className="-rotate-12 text-teal-400" size={30}/>Travio<span className="-ml-2 text-teal-400">.</span></Link>
          <p className="mt-4 max-w-sm text-sm leading-6 text-slate-300">Explore the world, one journey at a time. Discover destinations, plan your next trip, and travel smarter with Travio.</p>
          <div className="mt-5 flex gap-2.5">
            {socials.map(({ label, href, Icon }) => <a key={label} href={href} target="_blank" rel="noreferrer" aria-label={label} className="grid h-9 w-9 place-items-center rounded-full bg-white/[0.08] text-slate-100 transition hover:bg-teal-500 hover:text-white"><Icon size={15}/></a>)}
          </div>
        </div>

        <FooterColumn title="Quick Links" links={quickLinks}/>
        <FooterColumn title="Travel Resources" links={resources}/>

        <div>
          <FooterHeading>Newsletter</FooterHeading>
          <p className="mb-4 text-sm leading-6 text-slate-300">Get travel inspiration and the latest updates in your inbox.</p>
          <form action="/support" className="space-y-2.5">
            <label className="flex h-11 items-center gap-2.5 rounded-full border border-white/5 bg-white/[0.08] px-4 text-slate-300 focus-within:ring-2 focus-within:ring-teal-400/70">
              <Mail size={17} className="shrink-0"/><input type="email" name="email" required placeholder="Enter your email" aria-label="Email for newsletter" className="min-w-0 flex-1 bg-transparent text-sm text-white outline-none placeholder:text-slate-400"/>
            </label>
            <button type="submit" className="flex h-11 w-full items-center justify-center gap-2 rounded-full bg-gradient-to-r from-teal-500 to-cyan-500 text-sm font-bold text-white transition hover:brightness-110">Subscribe <ArrowRight size={15}/></button>
          </form>
        </div>
      </div>

      <div className="relative mx-auto flex max-w-7xl flex-col gap-4 border-t border-white/15 px-6 py-7 text-xs text-slate-300 sm:px-8 md:flex-row md:items-center md:justify-between">
        <p>© 2025 <Link href="/landing" className="font-semibold text-teal-400">Travio.</Link> All rights reserved.</p>
        <div className="flex flex-wrap items-center gap-x-3 gap-y-2"><Link href="/support" className="transition hover:text-teal-300">Privacy Policy</Link><span aria-hidden="true">|</span><Link href="/support" className="transition hover:text-teal-300">Terms of Service</Link><span aria-hidden="true">|</span><Link href="/support" className="transition hover:text-teal-300">Sitemap</Link><button type="button" onClick={() => window.scrollTo({top:0,behavior:"smooth"})} aria-label="Back to top" className="ml-2 grid h-10 w-10 place-items-center rounded-full border-2 border-teal-500 text-teal-400 transition hover:bg-teal-500 hover:text-white"><ArrowUp size={20}/></button></div>
      </div>
    </footer>
  );
}

function FooterColumn({title,links}:{title:string;links:{label:string;href:string}[]}) {
  return <div><FooterHeading>{title}</FooterHeading><ul className="space-y-2.5">{links.map(({label,href})=><li key={label}><Link href={href} className="group flex items-center justify-between gap-2 text-sm text-slate-300 transition hover:text-teal-300"><span>{label}</span><ChevronRight size={14} className="opacity-60 transition group-hover:translate-x-0.5 group-hover:opacity-100"/></Link></li>)}</ul></div>;
}

function FooterHeading({children}:{children:React.ReactNode}) {
  return <h2 className="mb-4 text-base font-bold text-white after:mt-2 after:block after:h-[3px] after:w-10 after:rounded-full after:bg-teal-500">{children}</h2>;
}
