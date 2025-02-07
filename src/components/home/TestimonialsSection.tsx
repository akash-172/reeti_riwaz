import { Star } from "lucide-react";
import Image from "next/image";
import { Card } from "@/components/ui/card";
import { testimonials } from "@/constants/Testimonials";

export function TestimonialsSection() {
  return (
    <section className="py-8 lg:py-16 px-4 bg-secondary/30">
      <div className="max-w-7xl mx-auto">
        <h2 className="text-3xl font-bold text-center mb-12 font-playfair">
          Testimonial
        </h2>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-2 md:gap-3">
          {testimonials.map(({ id, name, image, text, rating, occasion }) => {
            return (
              <Card key={id} className="p-6 h-full">
                <div className="flex items-center gap-4 mb-4">
                  <div className="relative h-12 w-12 rounded-full overflow-hidden">
                    <Image
                      src={image}
                      alt={name}
                      fill
                      className="object-cover"
                    />
                  </div>
                  <div>
                    <h3 className="font-semibold">{name}</h3>
                    <p className="text-sm text-muted-foreground">{occasion}</p>
                  </div>
                </div>
                <div className="flex gap-1 mb-3">
                  {[...Array(rating)].map((_, i) => (
                    <Star
                      key={i}
                      className="h-4 w-4 fill-primary text-primary"
                    />
                  ))}
                </div>
                <p className="text-muted-foreground">{text}</p>
              </Card>
            );
          })}
        </div>
      </div>
    </section>
  );
}
