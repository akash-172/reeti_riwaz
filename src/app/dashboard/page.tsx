import Metrics from "@/components/dashboard/dashboard-metrics";
import DashboardHeader from "@/components/dashboard/dashboard-header";
import RecentOrders from "@/components/dashboard/recent-orders";

const Dashboard = () => {
  return (
    <main className="p-2 flex flex-col gap-8">
      <DashboardHeader />
      <Metrics />
      <RecentOrders />
    </main>
  );
};

export default Dashboard;
