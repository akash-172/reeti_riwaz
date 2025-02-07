import Image from "next/image";
import { Card } from "@/components/ui/card";
// import { Badge } from '@/components/ui/badge';
import Link from "next/link";

const trendingItems = [
  {
    id: 1,
    name: "Designer Evening Gown",
    price: "₹2,999/day",
    image: "/images/t2.jpg",
    designer: "Sabyasachi",
    tag: "New Arrival",
  },
  {
    id: 2,
    name: "Bridal Lehenga",
    price: "₹5,999/day",
    image: "/images/l2.jpg",
    designer: "Manish Malhotra",
    tag: "Trending",
  },
  {
    id: 3,
    name: "Indo-Western Suit",
    price: "₹3,499/day",
    image: "/images/s2.jpg",
    designer: "Anita Dongre",
    tag: "Best Seller",
  },
  {
    id: 4,
    name: "Designer Silk Saree",
    price: "₹4,299/day",
    image: "/images/iw2.jpg",
    designer: "Tarun Tahiliani",
    tag: "Editor's Pick",
  },
];

export function TrendingSection() {
  return (
    <section className="py-8 px-4">
      <div className="max-w-7xl mx-auto">
        <div className="flex justify-between items-center mb-8">
          <h2 className="text-3xl font-bold font-playfair">Trending Now</h2>
          <Link href="/trending" className="text-primary hover:underline">
            View All
          </Link>
        </div>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-2 lg:gap-6">
          {trendingItems.map((item) => (
            <Card key={item.id} className="group overflow-hidden">
              <div className="relative">
                <div className="relative aspect-square lg:h-96 w-full">
                  <Image
                    src={item.image}
                    alt={item.name}
                    fill
                    className="object-cover transition-transform group-hover:scale-105"
                  />
                </div>
                {/* <Badge className="absolute top-4 right-4">{item.tag}</Badge> */}
              </div>
              <div className="py-4 px-2 lg:px-4">
                <h3 className="font-semibold text-base mb-1">{item.name}</h3>
                <p className="text-muted-foreground text-sm mb-2">
                  By {item.designer}
                </p>
                <p className="font-medium text-primary">{item.price}</p>
              </div>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}
