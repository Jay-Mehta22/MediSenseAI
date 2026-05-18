import { useEffect, useState } from "react";

import Sidebar from "../components/Sidebar";

import API from "../services/api";

import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
  CartesianGrid
} from "recharts";

import {
  Link
} from "react-router-dom";

function Dashboard() {

  const user = JSON.parse(
    localStorage.getItem("user")
  );

  const [history, setHistory] = useState([]);

  const [healthScore, setHealthScore] = useState(100);

  const [activeRisks, setActiveRisks] = useState(0);

  const [insuranceEstimate, setInsuranceEstimate] = useState(0);

  useEffect(() => {

    fetchHistory();

  }, []);

  const fetchHistory = async () => {

    try {

      const response = await API.get(
        `/history/${user.email}`
      );

      const data = response.data;

      setHistory(data);

      calculateAnalytics(data);

    } catch (err) {

      console.log(err);
    }
  };

  const calculateAnalytics = (data) => {

    if (data.length === 0) return;

    let totalRisk = 0;

    let highRisks = 0;

    data.forEach((item) => {

      totalRisk += item.risk;

      if (
        item.result === "High" ||
        item.result === "Moderate"
      ) {
        highRisks++;
      }
    });

    const avgRisk = totalRisk / data.length;

    const score = Math.max(
      0,
      Math.round(100 - avgRisk)
    );

    setHealthScore(score);

    setActiveRisks(highRisks);

    const insurance = Math.round(
      5000 + avgRisk * 220
    );

    setInsuranceEstimate(insurance);
  };

  const chartData = history.map((item, index) => ({
    name: `${index + 1}`,
    risk: item.risk
  }));

  return (

    <div className="min-h-screen bg-gradient-to-br from-[#040816] to-[#07111f] text-white">

      <Sidebar />

      <div className="lg:ml-[280px] p-6 md:p-10">

        <h1 className="text-5xl font-bold mb-3">
          Welcome Back {user.name}
        </h1>

        <p className="text-gray-400 text-lg mb-10">
          AI healthcare analytics dashboard
        </p>

        {/* TOP CARDS */}

        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-6">

          <Link to="/reports">

            <div className="bg-white/5 hover:bg-cyan-500/10 transition backdrop-blur-xl border border-white/10 rounded-3xl p-6">

              <p className="text-gray-400 mb-3">
                Health Score
              </p>

              <h2 className="text-5xl font-bold text-cyan-400">
                {healthScore}
              </h2>

            </div>

          </Link>

          <Link to="/reports">

            <div className="bg-white/5 hover:bg-red-500/10 transition backdrop-blur-xl border border-white/10 rounded-3xl p-6">

              <p className="text-gray-400 mb-3">
                Active Risks
              </p>

              <h2 className="text-5xl font-bold text-red-400">
                {activeRisks}
              </h2>

            </div>

          </Link>

          <Link to="/insurance">

            <div className="bg-white/5 hover:bg-green-500/10 transition backdrop-blur-xl border border-white/10 rounded-3xl p-6">

              <p className="text-gray-400 mb-3">
                Insurance Estimate
              </p>

              <h2 className="text-5xl font-bold text-green-400">
                ₹{insuranceEstimate}
              </h2>

            </div>

          </Link>

          <Link to="/reports">

            <div className="bg-white/5 hover:bg-purple-500/10 transition backdrop-blur-xl border border-white/10 rounded-3xl p-6">

              <p className="text-gray-400 mb-3">
                Predictions
              </p>

              <h2 className="text-5xl font-bold text-purple-400">
                {history.length}
              </h2>

            </div>

          </Link>

        </div>

        {/* LOWER SECTION */}

        <div className="grid grid-cols-1 xl:grid-cols-2 gap-6 mt-10">

          {/* CHART */}

          <div className="bg-white/5 backdrop-blur-xl border border-white/10 rounded-3xl p-8 h-[400px]">

            <h2 className="text-3xl font-semibold mb-6">
              Risk Trend Analytics
            </h2>

            <div className="h-[280px] mt-8">

              <ResponsiveContainer width="100%" height="100%">

                <LineChart data={chartData}>

                  <CartesianGrid
                    strokeDasharray="3 3"
                    stroke="#1f2937"
                  />

                  <XAxis
                    dataKey="name"
                    stroke="#9ca3af"
                  />

                  <YAxis stroke="#9ca3af" />

                  <Tooltip />

                  <Line
                    type="monotone"
                    dataKey="risk"
                    stroke="#22d3ee"
                    strokeWidth={4}
                  />

                </LineChart>

              </ResponsiveContainer>

            </div>

          </div>

          {/* LATEST REPORTS */}

          <div className="bg-white/5 backdrop-blur-xl border border-white/10 rounded-3xl p-8 h-[400px] overflow-auto">

            <h2 className="text-3xl font-semibold mb-8">
              Latest Reports
            </h2>

            <div className="space-y-5">

              {
                history.length > 0
                ?
                history.slice().reverse().map((item, index) => (

                  <div
                    key={index}
                    className="bg-[#0f172a] p-5 rounded-2xl"
                  >

                    <div className="flex justify-between">

                      <h3 className="text-xl font-semibold">
                        {item.disease}
                      </h3>

                      <span className={`
                        px-3 py-1 rounded-xl text-sm
                        ${
                          item.result === "High"
                          ?
                          "bg-red-500/20 text-red-300"
                          :
                          item.result === "Moderate"
                          ?
                          "bg-yellow-500/20 text-yellow-300"
                          :
                          "bg-green-500/20 text-green-300"
                        }
                      `}>

                        {item.result}

                      </span>

                    </div>

                    <p className="mt-3 text-gray-400">
                      Risk Score:
                      {" "}
                      {item.risk}%
                    </p>

                    <p className="mt-2 text-gray-500 text-sm">
                      {item.date}
                    </p>

                  </div>

                ))
                :
                <div className="bg-[#0f172a] p-6 rounded-2xl text-gray-400">

                  No predictions available yet

                </div>
              }

            </div>

          </div>

        </div>

      </div>

    </div>
  );
}

export default Dashboard;