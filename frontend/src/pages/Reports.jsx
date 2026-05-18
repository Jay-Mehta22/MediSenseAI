import {
  useEffect,
  useState
} from "react";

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

import DownloadReport from "../components/DownloadReport";

function Reports() {

  const [history, setHistory] = useState([]);

  const user = JSON.parse(
    localStorage.getItem("user")
  );

  useEffect(() => {

    fetchHistory();

  }, []);

  const fetchHistory = async () => {

    try {

      const response = await API.get(
        `/history/${user.email}`
      );

      setHistory(response.data);

    } catch (err) {

      console.log(err);
    }
  };

  const diabetesData = history
    .filter(item =>
      item.disease === "Diabetes"
    )
    .map((item, index) => ({
      name: index + 1,
      risk: item.risk
    }));

  const heartData = history
    .filter(item =>
      item.disease === "Heart Disease"
    )
    .map((item, index) => ({
      name: index + 1,
      risk: item.risk
    }));

  const kidneyData = history
    .filter(item =>
      item.disease === "Kidney Disease"
    )
    .map((item, index) => ({
      name: index + 1,
      risk: item.risk
    }));

  const latestRisk =
    history.length > 0
      ? history[0].risk
      : 0;

  const healthScore =
    Math.max(
      0,
      100 - latestRisk
    ).toFixed(0);

  return (

    <div className="min-h-screen bg-gradient-to-br from-[#040816] to-[#07111f] text-white">

      <Sidebar />

      <div className="lg:ml-[280px] p-6 md:p-10">

        <h1 className="text-5xl font-bold mb-3">
          Reports & Medical History
        </h1>

        <p className="text-gray-400 mb-10">
          Patient medical reports, trends and prediction history
        </p>

        {/* TOP CARDS */}

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-10">

          <div className="bg-white/5 border border-white/10 rounded-3xl p-8">

            <p className="text-gray-400 mb-3">
              Health Score
            </p>

            <h2 className="text-6xl font-bold text-cyan-400">
              {healthScore}
            </h2>

          </div>

          <div className="bg-white/5 border border-white/10 rounded-3xl p-8">

            <p className="text-gray-400 mb-3">
              Total Reports
            </p>

            <h2 className="text-6xl font-bold text-green-400">
              {history.length}
            </h2>

          </div>

          <div className="bg-white/5 border border-white/10 rounded-3xl p-8">

            <p className="text-gray-400 mb-3">
              Latest Risk
            </p>

            <h2 className="text-6xl font-bold text-red-400">
              {latestRisk}%
            </h2>

          </div>

        </div>

        {/* USER INFO */}

        <div className="bg-white/5 border border-white/10 rounded-3xl p-8 mb-10">

          <h2 className="text-3xl font-semibold mb-6">
            User Information
          </h2>

          <div className="space-y-3 text-lg text-gray-300">

            <p>
              Name:
              {" "}
              {user.name}
            </p>

            <p>
              Email:
              {" "}
              {user.email}
            </p>

          </div>

        </div>

        {/* CHARTS */}

        <div className="grid grid-cols-1 xl:grid-cols-3 gap-8 mb-10">

          {/* DIABETES */}

          <div className="bg-white/5 border border-white/10 rounded-3xl p-6">

            <h2 className="text-2xl font-semibold mb-6 text-pink-400">
              Diabetes Trend
            </h2>

            <ResponsiveContainer
              width="100%"
              height={250}
            >

              <LineChart data={diabetesData}>

                <CartesianGrid strokeDasharray="3 3" />

                <XAxis dataKey="name" />

                <YAxis />

                <Tooltip />

                <Line
                  type="monotone"
                  dataKey="risk"
                  stroke="#ec4899"
                  strokeWidth={3}
                />

              </LineChart>

            </ResponsiveContainer>

          </div>

          {/* HEART */}

          <div className="bg-white/5 border border-white/10 rounded-3xl p-6">

            <h2 className="text-2xl font-semibold mb-6 text-red-400">
              Heart Trend
            </h2>

            <ResponsiveContainer
              width="100%"
              height={250}
            >

              <LineChart data={heartData}>

                <CartesianGrid strokeDasharray="3 3" />

                <XAxis dataKey="name" />

                <YAxis />

                <Tooltip />

                <Line
                  type="monotone"
                  dataKey="risk"
                  stroke="#ef4444"
                  strokeWidth={3}
                />

              </LineChart>

            </ResponsiveContainer>

          </div>

          {/* KIDNEY */}

          <div className="bg-white/5 border border-white/10 rounded-3xl p-6">

            <h2 className="text-2xl font-semibold mb-6 text-cyan-400">
              Kidney Trend
            </h2>

            <ResponsiveContainer
              width="100%"
              height={250}
            >

              <LineChart data={kidneyData}>

                <CartesianGrid strokeDasharray="3 3" />

                <XAxis dataKey="name" />

                <YAxis />

                <Tooltip />

                <Line
                  type="monotone"
                  dataKey="risk"
                  stroke="#06b6d4"
                  strokeWidth={3}
                />

              </LineChart>

            </ResponsiveContainer>

          </div>

        </div>

        {/* HISTORY */}

        <div className="bg-white/5 border border-white/10 rounded-3xl p-8">

          <h2 className="text-3xl font-semibold mb-8">
            Prediction History
          </h2>

          <div className="space-y-6">

            {
              history.length > 0
              ?
              history.map((item, index) => (

                <div
                  key={index}
                  className="bg-[#0f172a] rounded-3xl p-6 border border-white/5"
                >

                  <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-6">

                    <div className="space-y-2">

                      <h3 className="text-2xl font-bold">

                        {item.disease}

                      </h3>

                      <p className="text-gray-400">
                        Date:
                        {" "}
                        {item.date}
                      </p>

                    </div>

                    <div className="flex gap-6 flex-wrap">

                      <div>

                        <p className="text-gray-400">
                          Risk
                        </p>

                        <h3 className="text-3xl font-bold">

                          {item.risk}%

                        </h3>

                      </div>

                      <div>

                        <p className="text-gray-400">
                          Result
                        </p>

                        <div className={`
                          px-4 py-2 rounded-xl mt-1 font-semibold
                          ${
                            item.result === "High"
                            ?
                            "bg-red-500/20 text-red-400"
                            :
                            item.result === "Moderate"
                            ?
                            "bg-yellow-500/20 text-yellow-400"
                            :
                            "bg-green-500/20 text-green-400"
                          }
                        `}>

                          {item.result}

                        </div>

                      </div>

                    </div>

                  </div>

                  <div className="mt-6 flex justify-end">

                    <DownloadReport
                      disease={item.disease}
                      result={{
                        probability: item.risk,
                        risk_level: item.result
                      }}
                      formData={{}}
                    />

                  </div>

                </div>

              ))
              :
              <div className="text-gray-400 text-xl">

                No prediction history found.

              </div>
            }

          </div>

        </div>

      </div>

    </div>
  );
}

export default Reports;