import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { TrendingUp, Users, ShoppingBag, IndianRupee } from "lucide-react";

const metrics = [
  {
    title: "Total Revenue",
    value: "₹89,454",
    change: "+20.1%",
    icon: IndianRupee,
  },
  {
    title: "Active Rentals",
    value: "23",
    change: "+12.5%",
    icon: ShoppingBag,
  },
  {
    title: "New Customers",
    value: "45",
    change: "+15.2%",
    icon: Users,
  },
  {
    title: "Growth Rate",
    value: "24.5%",
    change: "+4.3%",
    icon: TrendingUp,
  },
];

// import { formatPrice } from "@/lib/utils/formatting";

const Metrics = () => {
  return (
    <div className="grid gap-4 grid-cols-2 lg:grid-cols-4">
      {metrics.map((metric) => (
        <Card key={metric.title}>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">
              {metric.title}
            </CardTitle>
            <metric.icon className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{metric.value}</div>
            <p className="text-xs text-muted-foreground">
              <span className="text-green-500">{metric.change}</span> from last
              month
            </p>
          </CardContent>
        </Card>
      ))}
    </div>
  );
};

export default Metrics;
