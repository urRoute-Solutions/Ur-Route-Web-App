"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { Menu, LayoutDashboard, Bus } from "lucide-react";
import { Sheet, SheetContent, SheetTrigger } from "@/components/ui/sheet";
import { cn } from "@/lib/utils";

const NAV_LINKS = [
  { href: "#features", label: "Features" },
  { href: "#loyalty", label: "Loyalty" },
  { href: "#support", label: "Support" },
  { href: "/status", label: "Status" },
  { href: "/contact", label: "Contact" },
  { href: "#about", label: "About" },
];

interface SiteHeaderProps {
  /**
   * When provided by a server component (e.g. public info pages), the header
   * renders the correct "Dashboard" button instantly with no client-side flash.
   * When omitted, falls back to a one-shot /api/auth/me fetch on mount.
   *  - undefined → fetch on mount (unknown auth state)
   *  - null      → user is not authenticated (show Sign in)
   *  - string    → user is authenticated (show Dashboard link)
   */
  dashboardHref?: string | null;
}

export function SiteHeader({ dashboardHref: initialHref }: SiteHeaderProps = {}) {
  const [scrolled, setScrolled] = useState(false);
  const [dashboardHref, setDashboardHref] = useState<string | null | undefined>(initialHref);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Only run the client-side fetch when the server didn't pre-fill the auth state
  useEffect(() => {
    if (initialHref !== undefined) return;
    fetch("/api/auth/me")
      .then((r) => r.json())
      .then((json) => {
        const user = json.data?.user;
        if (!user) { setDashboardHref(null); return; }
        if (user.role === "OPERATOR") setDashboardHref("/operator/dashboard");
        else if (user.role === "ADMIN") setDashboardHref("/admin");
        else if (user.role === "AGENT") setDashboardHref("/agent/dashboard");
        else setDashboardHref("/dashboard");
      })
      .catch(() => setDashboardHref(null));
  }, [initialHref]);

  const isTransparent = !scrolled;

  const authButtons = dashboardHref ? (
    <Link
      href={dashboardHref}
      className={cn(
        "hidden sm:inline-flex items-center gap-1.5 rounded-full px-5 py-2 text-sm font-semibold transition-all",
        isTransparent
          ? "bg-[#F6B21A] text-[#08254B] hover:bg-[#E68A00]"
          : "bg-[#F6B21A] text-[#08254B] hover:bg-[#E68A00]"
      )}
    >
      <LayoutDashboard className="h-3.5 w-3.5" />
      Dashboard
    </Link>
  ) : (
    <>
      <Link
        href="/login"
        className={cn(
          "hidden sm:inline-flex items-center rounded-full px-5 py-2 text-sm font-semibold transition-all",
          isTransparent
            ? "text-white hover:bg-white/10"
            : "text-[#08254B] hover:bg-[#08254B]/8"
        )}
      >
        Login
      </Link>
      <Link
        href="/register"
        className="hidden sm:inline-flex items-center rounded-full bg-[#F6B21A] px-5 py-2 text-sm font-semibold text-[#08254B] transition-all hover:bg-[#E68A00] hover:shadow-md"
      >
        Sign Up
      </Link>
    </>
  );

  const mobileAuthButtons = dashboardHref ? (
    <Link
      href={dashboardHref}
      className="flex items-center gap-2 rounded-xl bg-[#F6B21A] px-4 py-2.5 text-sm font-bold text-[#08254B]"
    >
      <LayoutDashboard className="h-4 w-4" />
      Go to Dashboard
    </Link>
  ) : (
    <>
      <Link
        href="/login"
        className="flex items-center rounded-xl border border-[#EAD8B6] px-4 py-2.5 text-sm font-semibold text-[#08254B] hover:bg-[#FFF8EE]"
      >
        Login
      </Link>
      <Link
        href="/register"
        className="flex items-center justify-center rounded-xl bg-[#F6B21A] px-4 py-2.5 text-sm font-bold text-[#08254B]"
      >
        Sign Up
      </Link>
    </>
  );

  return (
    <header
      className={cn(
        "fixed inset-x-0 top-0 z-50 transition-all duration-300",
        scrolled
          ? "border-b border-[#EAD8B6]/60 bg-white/90 backdrop-blur-xl shadow-sm"
          : "border-b border-transparent bg-transparent"
      )}
    >
      <div className="container flex h-16 items-center justify-between gap-4">
        {/* Logo */}
        <Link href="/" className="shrink-0 flex items-center gap-2">
          <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-[#F6B21A]">
            <Bus className="h-4.5 w-4.5 text-[#08254B]" strokeWidth={2.5} />
          </div>
          <div className="flex flex-col leading-tight">
            <span
              className={cn(
                "text-lg font-black tracking-tight transition-colors",
                isTransparent ? "text-white" : "text-[#08254B]"
              )}
            >
              Ur<span className="text-[#F6B21A]">Route</span>
            </span>
            <span
              className={cn(
                "text-[9px] font-medium tracking-wide transition-colors hidden sm:block",
                isTransparent ? "text-white/60" : "text-[#666]"
              )}
            >
              Every Journey Earns You More
            </span>
          </div>
        </Link>

        {/* Center nav */}
        <nav className="hidden items-center gap-1 md:flex">
          {NAV_LINKS.map(({ href, label }) => (
            <Link
              key={label}
              href={href}
              className={cn(
                "rounded-full px-4 py-1.5 text-sm font-medium transition-colors",
                isTransparent
                  ? "text-white/80 hover:bg-white/10 hover:text-white"
                  : "text-[#444] hover:bg-[#FFF8EE] hover:text-[#08254B]"
              )}
            >
              {label}
            </Link>
          ))}
        </nav>

        {/* Right actions */}
        <div className="flex items-center gap-2">
          {authButtons}

          {/* Mobile menu */}
          <Sheet>
            <SheetTrigger asChild>
              <button
                className={cn(
                  "flex h-9 w-9 items-center justify-center rounded-lg transition-colors md:hidden",
                  isTransparent
                    ? "text-white hover:bg-white/10"
                    : "text-[#08254B] hover:bg-[#FFF8EE]"
                )}
                aria-label="Open menu"
              >
                <Menu className="h-5 w-5" />
              </button>
            </SheetTrigger>
            <SheetContent side="right" className="w-72 border-l border-[#EAD8B6] bg-white p-6">
              {/* Mobile logo */}
              <div className="mb-8 flex items-center gap-2">
                <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-[#F6B21A]">
                  <Bus className="h-4 w-4 text-[#08254B]" strokeWidth={2.5} />
                </div>
                <span className="text-lg font-black text-[#08254B]">
                  Ur<span className="text-[#F6B21A]">Route</span>
                </span>
              </div>

              <nav className="flex flex-col gap-1">
                {NAV_LINKS.map(({ href, label }) => (
                  <Link
                    key={label}
                    href={href}
                    className="rounded-xl px-3 py-2.5 text-sm font-medium text-[#444] transition-colors hover:bg-[#FFF8EE] hover:text-[#08254B]"
                  >
                    {label}
                  </Link>
                ))}
              </nav>
              <div className="mt-6 flex flex-col gap-2 border-t border-[#EAD8B6] pt-6">
                {mobileAuthButtons}
              </div>
            </SheetContent>
          </Sheet>
        </div>
      </div>
    </header>
  );
}
