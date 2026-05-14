import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  Tooltip,
  CartesianGrid,
  ResponsiveContainer
} from "recharts";

import {
  useEffect,
  useState
} from "react";

import api
from "../../api/axios";



export default function RevenueChart() {

  const [data, setData] =
    useState([]);

  useEffect(() => {

    async function fetchRevenueTrend() {

      try {

        const response =
          await api.post(
            "/chat",
            {
              question:
                "Show revenue trend"
            }
          );

        setData(
          response.data.data
        );

      } catch (error) {

        console.error(error);

      }

    }

    fetchRevenueTrend();

  }, []);

  return (

    <div className="bg-white rounded-xl shadow-md p-6">

      <h2 className="text-xl font-bold mb-4">

        Revenue Trend

      </h2>

      <ResponsiveContainer
        width="100%"
        height={300}
      >

        <LineChart data={data}>

          <CartesianGrid strokeDasharray="3 3" />

          <XAxis dataKey="month" />

          <YAxis />

          <Tooltip />

          <Line
            type="monotone"
            dataKey="revenue"
            stroke="#000"
          />

        </LineChart>

      </ResponsiveContainer>

    </div>

  );

}