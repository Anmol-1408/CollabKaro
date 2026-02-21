import Image from "next/image";
import { BackgroundPaths } from "@/components/ui/background-paths"
import Parallax from "@/components/landing/parallax"
import { CTA } from "@/components/landing/cta";
import { ServiceOrbit } from "@/components/landing/serviceOrbit";

export default function Home() {
  return (
    <div className="flex flex-col w-full">
      {/* hero section */}
      <div className="w-full">
        <BackgroundPaths title="Agency Name Here" />
      </div>
      {/* parallax section */}
      <div className="w-full">
        <Parallax />
      </div>
      {/* services section */}
      <div className="w-full">
        <ServiceOrbit />
      </div>
      {/* cta section */}
      <div className="w-full">
        <CTA />
      </div>
    </div>
  );
}