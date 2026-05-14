import {
  useEffect,
  useState
} from "react";

import api from "../api/axios";

import KPICard
from "./KPICard";

export default function KPICards() {

  const [stats, setStats] =
    useState({

      revenue: 0,

      wonDeals: 0,

      pendingTasks: 0,

      avgDealSize: 0

    });

  useEffect(() => {

    async function fetchKPIs() {

      try {

        const revenue =
          await api.post(
            "/chat",
            {
              question:
                "What is total revenue?"
            }
          );

        const wonDeals =
          await api.post(
            "/chat",
            {
              question:
                "Won deals this month"
            }
          );

        const pendingTasks =
          await api.post(
            "/chat",
            {
              question:
                "How many pending tasks?"
            }
          );

        const avgDealSize =
          await api.post(
            "/chat",
            {
              question:
                "Average deal size"
            }
          );

        setStats({

          revenue:
            revenue.data.data
              .total_revenue || 0,

          wonDeals:
            wonDeals.data.data
              .won_deals || 0,

          pendingTasks:
            pendingTasks.data.data
              .pending_tasks || 0,

          avgDealSize:
            avgDealSize.data.data
              .avg_deal_size || 0

        });

      } catch (error) {

        console.error(error);

      }

    }

    fetchKPIs();

  }, []);

  return (

    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">

      <KPICard
        title="Total Revenue"
        value={`₹${Number(
          stats.revenue
        ).toLocaleString("en-IN")}`}
      />

      <KPICard
        title="Won Deals"
        value={stats.wonDeals}
      />

      <KPICard
        title="Pending Tasks"
        value={stats.pendingTasks}
      />

      <KPICard
        title="Average Deal Size"
        value={`₹${Number(
          stats.avgDealSize
        ).toLocaleString("en-IN")}`}
      />

    </div>

  );

}