"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { cn } from "@/lib/utils";
import { Bus, LayoutDashboard, MapPin, CalendarDays, BookOpen, Gift, BarChart3, Menu, HeadphonesIcon, IndianRupee, Settings } from "lucide-react";
import { Sheet, SheetContent, SheetTrigger, SheetTitle } from "@/components/ui/sheet";
import { NavUser } from "./nav-user";

const NAV_ITEMS = [
  { href: "/operator/dashboard", label: "Dashboard", icon: LayoutDashboard },
  { href: "/operator/routes", label: "Routes", icon: MapPin },
  { href: "/operator/trips", label: "Trips", icon: CalendarDays },
  { href: "/operator/bookings", label: "Bookings", icon: BookOpen },
  { href: "/operator/offers", label: "Loyalty Offers", icon: Gift },
  { href: "/operator/analytics", label: "Analytics", icon: BarChart3 },
  { href: "/operator/revenue", label: "Revenue", icon: IndianRupee },
  { href: "/operator/support", label: "Support", icon: HeadphonesIcon },
  { href: "/operator/settings", label: "Settings", icon: Settings },
];

interface OperatorNavProps {
  user: { fullName: string; email: string };
  operatorName?: string;
}

function Logo({ name }: { name?: string }) {
  return (
    <Link href="/operator/dashboard" className="flex items-center gap-3 min-w-0">
      <div className="w-10 h-10 rounded-xl bg-[#F6B21A] flex items-center justify-center shrink-0 shadow-[0_0_15px_rgba(246,178,26,0.3)]">
        <Bus className="h-5 w-5 text-[#08254B]" />
      </div>
      <div className="min-w-0">
        <p className="font-extrabold text-[#F6B21A] text-lg tracking-tight leading-none">urRoute</p>
        {name && (
          <p className="text-[10px] text-white/50 font-black uppercase tracking-widest truncate max-w-[130px] mt-1">{name}</p>
        )}
      </div>
    </Link>
  );
}

function NavLinks() {
  const pathname = usePathname();
  return (
    <nav className="flex flex-col gap-1.5">
      {NAV_ITEMS.map(({ href, label, icon: Icon }) => {
        const active = pathname === href || pathname.startsWith(href + "/");
        return (
          <Link
            key={href}
            href={href}
            className={cn(
              "flex items-center gap-3 rounded-[1rem] px-4 py-3 text-sm font-black transition-all group",
              active
                ? "bg-[#F6B21A] text-[#08254B] shadow-sm transform scale-[1.02]"
                : "text-white/60 hover:bg-white/10 hover:text-white"
            )}
          >
            <Icon className={cn("h-4 w-4 shrink-0 transition-colors", active ? "text-[#08254B]" : "text-white/40 group-hover:text-white")} />
            {label}
          </Link>
        );
      })}
    </nav>
  );
}

export function OperatorNav({ user, operatorName }: OperatorNavProps) {
  return (
    <>
      {/* Desktop sidebar */}
      <aside className="hidden md:flex w-72 shrink-0 flex-col h-screen sticky top-0 bg-[#08254B] border-r border-[#EAD8B6]/10 shadow-[5px_0_30px_rgba(8,37,75,0.2)]">
        <div className="flex h-24 items-center justify-center border-b border-[#EAD8B6]/10 px-6">
          <Logo name={operatorName} />
        </div>

        <div className="flex-1 overflow-auto py-8 px-4 scrollbar-hide">
          <p className="px-4 mb-3 text-[10px] font-black uppercase tracking-widest text-[#F6B21A]/80">
            Operator Controls
          </p>
          <NavLinks />
        </div>

        <div className="border-t border-[#EAD8B6]/10 p-4 bg-black/10">
          <NavUser name={user.fullName} email={user.email} profileHref="/operator/profile" dark />
        </div>
      </aside>

      {/* Mobile top bar */}
      <header className="md:hidden sticky top-0 z-50 flex h-20 items-center justify-between bg-[#08254B] border-b border-[#EAD8B6]/10 px-4 shadow-[0_5px_30px_rgba(8,37,75,0.2)]">
        <Logo name={operatorName} />
        <div className="flex items-center gap-1">
          <Sheet>
            <SheetTrigger asChild>
              <button className="h-10 w-10 rounded-xl flex items-center justify-center text-[#F6B21A] hover:bg-white/10 transition-colors border border-[#F6B21A]/20">
                <Menu className="h-5 w-5" />
              </button>
            </SheetTrigger>
            <SheetContent side="left" className="w-72 p-0 bg-[#08254B] border-r border-[#EAD8B6]/10">
              <SheetTitle className="sr-only">Operator Menu</SheetTitle>
              <div className="flex h-20 items-center px-6 border-b border-[#EAD8B6]/10">
                <Logo name={operatorName} />
              </div>
              <div className="px-4 py-8">
                <p className="px-4 mb-3 text-[10px] font-black uppercase tracking-widest text-[#F6B21A]/80">
                  Operator Controls
                </p>
                <NavLinks />
              </div>
              <div className="absolute bottom-0 w-full border-t border-[#EAD8B6]/10 p-4 bg-black/10">
                <NavUser name={user.fullName} email={user.email} profileHref="/operator/profile" dark />
              </div>
            </SheetContent>
          </Sheet>
        </div>
      </header>
    </>
  );
}
