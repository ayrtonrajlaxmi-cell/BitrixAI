import Sidebar from "../components/Sidebar";

import KPICards from "../components/KPICards";
import RevenueChart from "../components/charts/RevenueChart";

export default function DashboardPage() {

  return (

    <div className="flex h-screen bg-gray-100">

      <Sidebar />

      <div className="flex-1 overflow-y-auto p-6">

        <h1 className="text-3xl font-bold mb-6">
          AI CRM Dashboard
        </h1>

        <KPICards />

        <div className="mt-6">
          <RevenueChart />
        </div>

      </div>

    </div>

  );

}