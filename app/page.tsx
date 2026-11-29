import { LandingMarkup } from "@/components/landing/LandingMarkup";
import { SiteEffects } from "@/components/landing/SiteEffects";
import { SiteHeader } from "@/components/landing/SiteHeader";

export default function HomePage() {
  return (
    <>
      <SiteEffects />
      <SiteHeader />
      <LandingMarkup />
    </>
  );
}