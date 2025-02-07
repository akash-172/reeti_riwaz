// import { Button } from "@/components/ui/button";
import Image from "next/image";

export function HeroBanner() {
  return (
    <div className="w-full">
      <Image
        src="/images/banner_men.jpeg"
        alt="Fashion Banner"
        width={3000}
        height={1000}
      />
    </div>
  );
}
