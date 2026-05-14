import KPICards
from "../components/KPICards";

import ChatBox
from "../components/ChatBox";

import RevenueChart
from "../components/charts/RevenueChart";

export default function DashboardPage() {

  return (

    <div className="min-h-screen bg-gray-100 p-6">

      <h1 className="text-3xl font-bold mb-6">

        AI CRM Dashboard

      </h1>

      <KPICards />
  <RevenueChart />
      <ChatBox />

    </div>

  );

}