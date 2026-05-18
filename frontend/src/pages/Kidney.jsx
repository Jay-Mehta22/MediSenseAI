import { useState, useEffect, useRef } from "react";

import Sidebar from "../components/Sidebar";

import API from "../services/api";

import GaugeComponent from "react-gauge-component";

import DownloadReport from "../components/DownloadReport";

function Kidney() {
  const user = JSON.parse(
    localStorage.getItem("user")
  );

  const reportRef = useRef();

  const [formData, setFormData] = useState(() => {

    const saved = localStorage.getItem(
      `kidneyForm_${user?.email}`
    );

    return saved
      ? JSON.parse(saved)
      : {
          age: 45,
          blood_pressure: 80,
          specific_gravity: 1.02,
          albumin: 1,
          sugar: 0,
          blood_glucose_random: 120,
          blood_urea: 40,
          serum_creatinine: 1.2
        };
  });

  const [result, setResult] = useState(() => {

    const saved = localStorage.getItem(
      `kidneyResult_${user?.email}`
    );

    return saved
      ? JSON.parse(saved)
      : null;
  });

  useEffect(() => {

    localStorage.setItem(
      `kidneyForm_${user?.email}`,
      JSON.stringify(formData)
    );

  }, [formData]);

  useEffect(() => {

    if (result) {

      localStorage.setItem(
        `kidneyResult_${user?.email}`,
        JSON.stringify(result)
      );
    }

  }, [result]);

  const handleChange = (e) => {

    setFormData({
      ...formData,
      [e.target.name]: Number(e.target.value)
    });
  };

  const handleSubmit = async () => {

    try {

      const response = await API.post(
        "/predict/kidney",
        formData
      );

      setResult(response.data);

      const user = JSON.parse(
        localStorage.getItem("user")
      );

      await API.post(
        "/save-history",
        {
          email: user.email,
          disease: "Kidney Disease",
          risk: response.data.probability,
          result: response.data.risk_level,
          date: new Date().toLocaleString()
        }
      );

    } catch (err) {

      console.log(err);

      alert("Prediction failed");
    }
  };

  const riskColor =
    result?.risk_level === "High"
      ? "from-red-900/80 to-red-700/60 border-red-500/30"
      : result?.risk_level === "Moderate"
      ? "from-yellow-900/70 to-yellow-700/50 border-yellow-500/30"
      : "from-green-900/70 to-green-700/50 border-green-500/30";

  return (

    <div className="min-h-screen bg-gradient-to-br from-[#040816] to-[#07111f] text-white">

      <Sidebar />

      <div className="lg:ml-[280px] p-6 md:p-10">

        <h1 className="text-5xl font-bold mb-3">
          Kidney Disease Prediction
        </h1>

        <p className="text-gray-400 mb-10">
          AI-powered renal healthcare analytics
        </p>

        <div className="grid grid-cols-1 xl:grid-cols-2 gap-8">

          {/* LEFT */}

          <div className="bg-white/5 backdrop-blur-xl border border-white/10 rounded-3xl p-8 space-y-8">

            {/* AGE */}

            <div>

              <div className="flex justify-between mb-3">
                <span>Age</span>
                <span>{formData.age}</span>
              </div>

              <input
                type="range"
                min="1"
                max="100"
                name="age"
                value={formData.age}
                onChange={handleChange}
                className="w-full"
              />

            </div>

            {/* BP */}

            <div>

              <div className="flex justify-between mb-3">
                <span>Blood Pressure</span>
                <span>{formData.blood_pressure}</span>
              </div>

              <input
                type="range"
                min="40"
                max="200"
                name="blood_pressure"
                value={formData.blood_pressure}
                onChange={handleChange}
                className="w-full"
              />

            </div>

            {/* SG */}

            <div>

              <div className="flex justify-between mb-3">
                <span>Specific Gravity</span>
                <span>{formData.specific_gravity}</span>
              </div>

              <input
                type="range"
                min="1"
                max="2"
                step="0.01"
                name="specific_gravity"
                value={formData.specific_gravity}
                onChange={handleChange}
                className="w-full"
              />

            </div>

            {/* ALBUMIN */}

            <div>

              <div className="flex justify-between mb-3">
                <span>Albumin</span>
                <span>{formData.albumin}</span>
              </div>

              <input
                type="range"
                min="0"
                max="5"
                name="albumin"
                value={formData.albumin}
                onChange={handleChange}
                className="w-full"
              />

            </div>

            {/* SUGAR */}

            <div>

              <div className="flex justify-between mb-3">
                <span>Sugar</span>
                <span>{formData.sugar}</span>
              </div>

              <input
                type="range"
                min="0"
                max="5"
                name="sugar"
                value={formData.sugar}
                onChange={handleChange}
                className="w-full"
              />

            </div>

            {/* BGR */}

            <div>

              <div className="flex justify-between mb-3">
                <span>Blood Glucose</span>
                <span>{formData.blood_glucose_random}</span>
              </div>

              <input
                type="range"
                min="50"
                max="500"
                name="blood_glucose_random"
                value={formData.blood_glucose_random}
                onChange={handleChange}
                className="w-full"
              />

            </div>

            {/* BU */}

            <div>

              <div className="flex justify-between mb-3">
                <span>Blood Urea</span>
                <span>{formData.blood_urea}</span>
              </div>

              <input
                type="range"
                min="1"
                max="200"
                name="blood_urea"
                value={formData.blood_urea}
                onChange={handleChange}
                className="w-full"
              />

            </div>

            {/* SC */}

            <div>

              <div className="flex justify-between mb-3">
                <span>Serum Creatinine</span>
                <span>{formData.serum_creatinine}</span>
              </div>

              <input
                type="range"
                min="0"
                max="15"
                step="0.1"
                name="serum_creatinine"
                value={formData.serum_creatinine}
                onChange={handleChange}
                className="w-full"
              />

            </div>

            <button
              onClick={handleSubmit}
              className="w-full bg-cyan-500 hover:bg-cyan-400 transition p-4 rounded-2xl text-xl font-semibold"
            >
              Analyze Kidney Health
            </button>

          </div>

          {/* RIGHT */}

          <div
            ref={reportRef}
            className="bg-white/5 backdrop-blur-xl border border-white/10 rounded-3xl p-8"
          >

            {
              result
              ?
              <div className="space-y-8">

                {/* ALERT CARD */}

                <div className={`
                  bg-gradient-to-r
                  ${riskColor}
                  border
                  rounded-3xl
                  p-8
                `}>

                  <h2 className="text-4xl font-bold mb-4">

                    {
                      result.risk_level === "High"
                      ? "🚨 High Risk Detected"
                      : result.risk_level === "Moderate"
                      ? "⚠ Moderate Risk"
                      : "✅ Low Risk"
                    }

                  </h2>

                  <div className="text-6xl font-bold mb-4">

                    {result.probability}%

                  </div>

                  <p className="text-lg text-gray-200">

                    {
                      result.risk_level === "High"
                      ? "Immediate renal monitoring recommended."
                      : result.risk_level === "Moderate"
                      ? "Regular kidney monitoring advised."
                      : "Kidney health currently appears stable."
                    }

                  </p>

                </div>

                {/* METRICS */}

                <div className="grid grid-cols-3 gap-4">

                  <div className="bg-[#0f172a] rounded-2xl p-5">

                    <p className="text-gray-400 mb-2">
                      Risk %
                    </p>

                    <h3 className="text-3xl font-bold">
                      {result.probability}%
                    </h3>

                  </div>

                  <div className="bg-[#0f172a] rounded-2xl p-5">

                    <p className="text-gray-400 mb-2">
                      Status
                    </p>

                    <h3 className="text-2xl font-bold">
                      {result.risk_level}
                    </h3>

                  </div>

                  <div className="bg-[#0f172a] rounded-2xl p-5">

                    <p className="text-gray-400 mb-2">
                      Health
                    </p>

                    <h3 className="text-2xl font-bold">
                      {
                        result.probability > 70
                        ? "Critical"
                        : result.probability > 40
                        ? "Monitor"
                        : "Stable"
                      }
                    </h3>

                  </div>

                </div>

                {/* GAUGE */}

                <div className="bg-[#0f172a] rounded-3xl p-8 flex justify-center">

                  <GaugeComponent
                    type="semicircle"
                    value={result.probability}
                    minValue={0}
                    maxValue={100}
                    arc={{
                      colorArray: [
                        "#22c55e",
                        "#eab308",
                        "#ef4444"
                      ],
                      subArcs: [
                        { limit: 40 },
                        { limit: 70 },
                        { limit: 100 }
                      ]
                    }}
                    pointer={{
                      color: "#ffffff"
                    }}
                    labels={{
                      valueLabel: {
                        style: {
                          fontSize: "45px",
                          fill: "#ffffff"
                        }
                      }
                    }}
                  />

                </div>

                {/* RECOMMENDATIONS */}

                <div className="bg-[#0f172a] rounded-3xl p-8">

                  <h2 className="text-3xl font-semibold mb-6">
                    AI Recommendations
                  </h2>

                  <ul className="space-y-4 text-lg text-gray-300">

                    <li>
                      • Maintain proper hydration daily
                    </li>

                    <li>
                      • Reduce excess sodium intake
                    </li>

                    <li>
                      • Monitor creatinine and urea levels
                    </li>

                    <li>
                      • Schedule periodic renal checkups
                    </li>

                  </ul>

                </div>

                {/* PDF */}

                <div className="flex justify-end">

                  <DownloadReport
                    disease="Kidney Disease"
                    result={result}
                    formData={formData}
                  />

                </div>

              </div>
              :
              <div className="h-full flex items-center justify-center text-gray-500 text-2xl">

                Submit kidney parameters for AI analysis

              </div>
            }

          </div>

        </div>

      </div>

    </div>
  );
}

export default Kidney;