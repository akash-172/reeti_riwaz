import { Clock, Package, RefreshCw, Truck } from "lucide-react";

const features = [
  {
    icon: Clock,
    title: "Flexible Duration",
    description: "Choose from 3, 5, or 7 days rental duration",
  },
  {
    icon: Package,
    title: "Free Try-On",
    description: "Book a free trial session before renting",
  },
  {
    icon: Truck,
    title: "Free Delivery",
    description: "Free shipping and returns on all orders",
  },
  {
    icon: RefreshCw,
    title: "Easy Returns",
    description: "Hassle-free returns within rental period",
  },
];

export function FeaturesSection() {
  return (
    <section className="bg-secondary/50 py-16 px-4">
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-8">
          {features.map((feature) => (
            <div
              key={feature.title}
              className="flex flex-col items-center text-center"
            >
              <feature.icon className="h-8 w-8 mb-4 text-primary" />
              <h3 className="text-lg font-semibold mb-2">{feature.title}</h3>
              <p className="text-muted-foreground">{feature.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
