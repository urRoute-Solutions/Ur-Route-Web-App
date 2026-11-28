import { redirect } from "next/navigation";
import { getPrincipal } from "@/lib/auth/session";
import { userRepository } from "@/repositories/user.repository";
import { TravelerNav } from "@/components/layout/traveler-nav";
import { VerifyEmailBanner } from "@/components/auth/verify-email-banner";
import { PushNotificationSetup } from "@/components/push-notification-setup";

export default async function TravelerLayout({ children }: { children: React.ReactNode }) {
  const principal = await getPrincipal();
  if (!principal) redirect("/login");
  if (principal.role !== "TRAVELER") redirect("/");

  const user = await userRepository.findById(principal.userId);
  if (!user) redirect("/login");

  return (
    <div
      className="min-h-screen font-sans-luxury text-[#1D1A1C] selection:bg-[#F39419]/25"
      style={{
        background:
          "linear-gradient(180deg, #F7D9C6 0%, #FBE7DA 45%, #FDF0E7 100%)",
      }}
    >
      <TravelerNav user={{ fullName: user.fullName, email: user.email }} />
      {!user.emailVerified && <VerifyEmailBanner email={user.email} />}
      <PushNotificationSetup />
      <main>{children}</main>
    </div>
  );
}
