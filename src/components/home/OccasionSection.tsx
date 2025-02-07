import Image from "next/image";
import { Card } from "@/components/ui/card";
import Link from "next/link";

const occasions = [
  {
    id: 1,
    name: "Wedding Collection",
    image: "/images/s9.jpg",
    href: "/category/wedding",
  },
  {
    id: 2,
    name: "Party Wear",
    image: "/images/l4.jpg",
    href: "/category/party",
  },
  {
    id: 3,
    name: "Traditional",
    image: "/images/l5.jpg",
    href: "/category/traditional",
  },
  {
    id: 4,
    name: "Accessories",
    image: "/images/accessories.jpg",
    href: "/category/accessories",
  },
];

export function OccasionSection() {
  return (
    <section className="py-8 px-4">
      <div className="max-w-7xl mx-auto">
        <h2 className="text-3xl font-bold mb-8 text-center font-playfair">
          Shop by Occasion
        </h2>
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 lg:gap-6">
          {occasions.map((occasion) => (
            <Link key={occasion.id} href={occasion.href}>
              <Card className="group overflow-hidden">
                <div className="relative h-56 lg:h-96 w-full">
                  <Image
                    src={occasion.image}
                    alt={occasion.name}
                    fill
                    className="object-cover transition-transform group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-black/30 flex items-end p-6">
                    <h3 className="text-xl font-semibold text-white">
                      {occasion.name}
                    </h3>
                  </div>
                </div>
              </Card>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
