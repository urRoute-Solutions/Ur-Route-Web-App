import Link from "next/link";
import { Facebook, Instagram, Youtube, Twitter, Bus } from "lucide-react";

const COMPANY = [
  { href: "/about", label: "About Us" },
  { href: "/contact", label: "Careers" },
  { href: "/contact", label: "Contact Us" },
];

const SUPPORT = [
  { href: "/support/tickets", label: "Help Center" },
  { href: "/terms", label: "Terms & Conditions" },
  { href: "/privacy", label: "Privacy Policy" },
];

const RESOURCES = [
  { href: "/search", label: "Search Buses" },
  { href: "/#loyalty", label: "Loyalty Program" },
  { href: "/faq", label: "FAQ" },
  { href: "/status", label: "System Status" },
];

const SOCIALS = [
  { href: "https://facebook.com", icon: Facebook, label: "Facebook" },
  { href: "https://instagram.com", icon: Instagram, label: "Instagram" },
  { href: "https://youtube.com", icon: Youtube, label: "YouTube" },
  { href: "https://twitter.com", icon: Twitter, label: "Twitter" },
];

function FooterColumn({
  title,
  links,
}: {
  title: string;
  links: { href: string; label: string }[];
}) {
  return (
    <div>
      <h3 className="mb-4 text-xs font-bold uppercase tracking-widest text-white/40">
        {title}
      </h3>
      <ul className="space-y-3">
        {links.map(({ href, label }) => (
          <li key={label}>
            <Link
              href={href}
              className="text-sm text-white/60 transition-colors hover:text-[#F6B21A]"
            >
              {label}
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );
}

export function SiteFooter() {
  return (
    <footer style={{ backgroundColor: "#061A35" }} className="text-white">
      {/* Station silhouette strip */}
      <div
        className="w-full overflow-hidden"
        style={{ height: 48, background: "linear-gradient(to bottom, transparent, #061A35)" }}
      >
        <svg
          viewBox="0 0 1440 48"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          className="w-full h-full"
          preserveAspectRatio="none"
        >
          {/* Station skyline silhouette */}
          <rect x="0" y="30" width="80" height="18" fill="#08254B" opacity="0.5" />
          <rect x="20" y="18" width="20" height="30" fill="#08254B" opacity="0.5" />
          <rect x="100" y="24" width="60" height="24" fill="#08254B" opacity="0.4" />
          <rect x="115" y="14" width="10" height="34" fill="#08254B" opacity="0.4" />
          <rect x="200" y="20" width="100" height="28" fill="#08254B" opacity="0.35" />
          <rect x="230" y="10" width="15" height="38" fill="#08254B" opacity="0.35" />
          <rect x="350" y="26" width="80" height="22" fill="#08254B" opacity="0.3" />
          <rect x="500" y="22" width="60" height="26" fill="#08254B" opacity="0.3" />
          <rect x="520" y="12" width="8" height="36" fill="#08254B" opacity="0.3" />
          <rect x="700" y="28" width="50" height="20" fill="#08254B" opacity="0.25" />
          <rect x="900" y="24" width="70" height="24" fill="#08254B" opacity="0.3" />
          <rect x="1100" y="20" width="90" height="28" fill="#08254B" opacity="0.35" />
          <rect x="1125" y="8" width="12" height="40" fill="#08254B" opacity="0.35" />
          <rect x="1300" y="26" width="60" height="22" fill="#08254B" opacity="0.4" />
          <rect x="1380" y="18" width="60" height="30" fill="#08254B" opacity="0.45" />
        </svg>
      </div>

      <div className="container py-14">
        <div className="grid grid-cols-2 gap-10 md:grid-cols-5 lg:gap-16">
          {/* Brand column */}
          <div className="col-span-2">
            <Link href="/" className="inline-flex items-center gap-2 mb-4">
              <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-[#F6B21A]">
                <Bus className="h-5 w-5 text-[#08254B]" strokeWidth={2.5} />
              </div>
              <div className="flex flex-col leading-tight">
                <span className="text-xl font-black text-white">
                  Ur<span className="text-[#F6B21A]">Route</span>
                </span>
                <span className="text-[9px] font-medium text-white/40 tracking-wide">
                  Every Journey Earns You More
                </span>
              </div>
            </Link>
            <p className="mt-2 max-w-xs text-sm leading-relaxed text-white/50">
              India&apos;s smartest bus booking platform with loyalty rewards. 
              Travel more, earn more, unlock benefits.
            </p>

            {/* Social icons */}
            <div className="mt-6 flex items-center gap-3">
              {SOCIALS.map(({ href, icon: Icon, label }) => (
                <Link
                  key={label}
                  href={href}
                  aria-label={label}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex h-9 w-9 items-center justify-center rounded-full border border-white/10 text-white/50 transition-all hover:border-[#F6B21A]/50 hover:bg-[#F6B21A]/10 hover:text-[#F6B21A]"
                >
                  <Icon className="h-4 w-4" />
                </Link>
              ))}
            </div>

            <p className="mt-6 text-xs text-white/30">
              © 2026 urRoute Solutions. All rights reserved.
            </p>
          </div>

          <FooterColumn title="Company" links={COMPANY} />
          <FooterColumn title="Support" links={SUPPORT} />
          <FooterColumn title="Resources" links={RESOURCES} />
        </div>
      </div>

      {/* Bottom bar */}
      <div style={{ borderTop: "1px solid rgba(255,255,255,0.07)" }}>
        <div className="container flex flex-col items-center justify-between gap-3 py-5 sm:flex-row">
          <p className="text-xs text-white/30">
            Safe · Smart · Comfortable · Trusted by 10,000+ travelers
          </p>
          <div className="flex items-center gap-4 text-xs text-white/30">
            <Link href="/terms" className="hover:text-white/60 transition-colors">Terms</Link>
            <Link href="/privacy" className="hover:text-white/60 transition-colors">Privacy</Link>
            <Link href="/faq" className="hover:text-white/60 transition-colors">FAQ</Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
