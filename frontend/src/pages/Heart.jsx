import {
  useState,
  useEffect
} from "react";

import Sidebar from "../components/Sidebar";
import API from "../services/api";

import GaugeComponent from "react-gauge-component";

import DownloadReport from "../components/DownloadReport";

function Heart() {
    const user = JSON.parse(
      localStorage.getItem("user")
    );

  const [formData, setFormData] = useState(() => {

    const saved = localStorage.getItem(
      `heartForm_${user?.email}`
    );

    return saved
      ? JSON.parse(saved)
      : {
          age: 45,
          sex: 1,
          cp: 1,
          trestbps: 120,
          chol: 220,
          fbs: 0,
          thalach: 150,
          exang: 0
        };
  });

  const [result, setResult] = useState(() => {

    const saved = localStorage.getItem(
      `heartResult_${user?.email}`
    );

    return saved
      ? JSON.parse(saved)
      : null;
  });

  const [loading, setLoading] = useState(false);

  const [error, setError] = useState("");

  useEffect(() => {

    localStorage.setItem(
      `heartForm_${user?.email}`,
      JSON.stringify(formData)
    );

  }, [formData]);

  useEffect(() => {

    if (result) {

      localStorage.setItem(
        `heartResult_${user?.email}`,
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

    setError("");

    if (
      formData.age <= 0 ||
      formData.trestbps <= 0 ||
      formData.chol <= 0
    ) {

      setError(
        "Please enter valid medical values."
      );

      return;
    }

    try {

      setLoading(true);

      const response = await API.post(
        "/predict/heart",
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
          disease: "Heart Disease",
          risk: response.data.probability,
          result: response.data.risk_level,
          date: new Date().toLocaleString()
        }
      );

      setLoading(false);

    } catch (err) {

      console.log(err);

      setError("Prediction failed.");

      setLoading(false);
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
          Heart Disease Prediction
        </h1>

        <p className="text-gray-400 mb-10">
          AI-powered cardiovascular analytics
        </p>

        <div className="grid grid-cols-1 xl:grid-cols-2 gap-8">

          {/* LEFT PANEL */}

          <div className="bg-white/5 backdrop-blur-xl border border-white/10 rounded-3xl p-8 space-y-8">

            {/* AGE */}

            <div>

              <div className="flex justify-between mb-3">
                <span>Age</span>
                <span>{formData.age}</span>
              </div>

              <input
                type="range"
                min="20"
                max="100"
                name="age"
                value={formData.age}
                onChange={handleChange}
                className="w-full"
              />

            </div>

            {/* GENDER */}

            <div>

              <label className="block mb-3">
                Gender
              </label>

              <select
                name="sex"
                value={formData.sex}
                onChange={handleChange}
                className="bg-[#0f172a] p-4 rounded-2xl w-full"
              >

                <option value={1}>
                  Male
                </option>

                <option value={0}>
                  Female
                </option>

              </select>

            </div>

            {/* CHEST PAIN */}

            <div>

              <label className="block mb-3">
                Chest Pain Type
              </label>

              <select
                name="cp"
                value={formData.cp}
                onChange={handleChange}
                className="bg-[#0f172a] p-4 rounded-2xl w-full"
              >

                <option value={0}>
                  Typical Angina
                </option>

                <option value={1}>
                  Atypical Angina
                </option>

                <option value={2}>
                  Non-anginal
                </option>

                <option value={3}>
                  Asymptomatic
                </option>

              </select>

            </div>

            {/* BLOOD PRESSURE */}

            <div>

              <div className="flex justify-between mb-3">
                <span>Blood Pressure</span>
                <span>{formData.trestbps}</span>
              </div>

              <input
                type="range"
                min="80"
                max="220"
                name="trestbps"
                value={formData.trestbps}
                onChange={handleChange}
                className="w-full"
              />

            </div>

            {/* CHOLESTEROL */}

            <div>

              <div className="flex justify-between mb-3">
                <span>Cholesterol</span>
                <span>{formData.chol}</span>
              </div>

              <input
                type="range"
                min="100"
                max="600"
                name="chol"
                value={formData.chol}
                onChange={handleChange}
                className="w-full"
              />

            </div>

            {/* HEART RATE */}

            <div>

              <div className="flex justify-between mb-3">
                <span>Max Heart Rate</span>
                <span>{formData.thalach}</span>
              </div>

              <input
                type="range"
                min="60"
                max="220"
                name="thalach"
                value={formData.thalach}
                onChange={handleChange}
                className="w-full"
              />

            </div>

            {/* EXANG */}

            <div>

              <label className="block mb-3">
                Exercise Induced Angina
              </label>

              <select
                name="exang"
                value={formData.exang}
                onChange={handleChange}
                className="bg-[#0f172a] p-4 rounded-2xl w-full"
              >

                <option value={0}>
                  No
                </option>

                <option value={1}>
                  Yes
                </option>

              </select>

            </div>

            {/* ERROR */}

            {
              error &&
              <div className="bg-red-500/20 border border-red-500/30 text-red-300 p-4 rounded-2xl">
                {error}
              </div>
            }

            {/* BUTTON */}

            <button
              onClick={handleSubmit}
              disabled={loading}
              className="w-full bg-cyan-500 hover:bg-cyan-400 transition p-4 rounded-2xl text-xl font-semibold disabled:opacity-50"
            >

              {
                loading
                ?
                "Analyzing..."
                :
                "Analyze Heart Health"
              }

            </button>

          </div>

          {/* RIGHT PANEL */}

          <div className="bg-white/5 backdrop-blur-xl border border-white/10 rounded-3xl p-8">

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
                      ? "Immediate cardiovascular monitoring recommended."
                      : result.risk_level === "Moderate"
                      ? "Routine cardiac monitoring advised."
                      : "Heart health currently appears stable."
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
                      • Maintain regular cardiovascular exercise
                    </li>

                    <li>
                      • Reduce high cholesterol foods
                    </li>

                    <li>
                      • Monitor blood pressure regularly
                    </li>

                    <li>
                      • Schedule periodic heart checkups
                    </li>

                  </ul>

                </div>

                {/* PDF */}

                <div className="flex justify-end">

                  <DownloadReport
                    disease="Heart Disease"
                    result={result}
                    formData={formData}
                  />

                </div>

              </div>
              :
              <div className="h-full flex items-center justify-center text-gray-500 text-2xl">

                Submit heart parameters for AI analysis

              </div>
            }

          </div>

        </div>

      </div>

    </div>
  );
}

export default Heart;