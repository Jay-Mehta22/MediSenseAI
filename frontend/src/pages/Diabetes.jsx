import {
  useState,
  useEffect
} from "react";

import Sidebar from "../components/Sidebar";

import API from "../services/api";

import GaugeComponent from "react-gauge-component";

import DownloadReport from "../components/DownloadReport";

function Diabetes() {
    const user = JSON.parse(
      localStorage.getItem("user")
    );

  const [formData, setFormData] = useState(() => {

    const saved = localStorage.getItem(
      `diabetesForm_${user?.email}`
    );

    return saved
      ? JSON.parse(saved)
      : {
          pregnancies: 0,
          glucose: 120,
          blood_pressure: 80,
          skin_thickness: 20,
          insulin: 80,
          bmi: 25,
          diabetes_pedigree_function: 0.5,
          age: 30
        };
  });

  const [result, setResult] = useState(() => {

    const saved = localStorage.getItem(
      `diabetesResult_${user?.email}`
    );

    return saved
      ? JSON.parse(saved)
      : null;
  });

  const [loading, setLoading] = useState(false);

  const [error, setError] = useState("");

  useEffect(() => {

    localStorage.setItem(
      `diabetesForm_${user?.email}`,
      JSON.stringify(formData)
    );

  }, [formData]);

  useEffect(() => {

    if (result) {

      localStorage.setItem(
        `diabetesResult_${user?.email}`,
        JSON.stringify(result)
      );
    }

  }, [result]);

  const handleChange = (e) => {

    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = async () => {

    setError("");

    if (
      formData.glucose <= 0 ||
      formData.bmi <= 0 ||
      formData.age <= 0
    ) {

      setError(
        "Please enter valid medical values."
      );

      return;
    }

    try {

      setLoading(true);

      const response = await API.post(
        "/predict/diabetes",
        {
          pregnancies: Number(formData.pregnancies),
          glucose: Number(formData.glucose),
          blood_pressure: Number(formData.blood_pressure),
          skin_thickness: Number(formData.skin_thickness),
          insulin: Number(formData.insulin),
          bmi: Number(formData.bmi),
          diabetes_pedigree_function: Number(formData.diabetes_pedigree_function),
          age: Number(formData.age)
        }
      );

      setResult(response.data);

      const user = JSON.parse(
        localStorage.getItem("user")
      );

      await API.post(
        "/save-history",
        {
          email: user.email,
          disease: "Diabetes",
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
          Diabetes Prediction
        </h1>

        <p className="text-gray-400 mb-10">
          AI-powered diabetes risk analytics
        </p>

        <div className="grid grid-cols-1 xl:grid-cols-2 gap-8">

          {/* LEFT PANEL */}

          <div className="bg-white/5 backdrop-blur-xl border border-white/10 rounded-3xl p-8 space-y-8">

            {/* AGE */}

            <div>

              <div className="flex justify-between mb-2">
                <label>Age</label>
                <span>{formData.age}</span>
              </div>

              <input
                type="range"
                min="1"
                max="120"
                name="age"
                value={formData.age}
                onChange={handleChange}
                className="w-full"
              />

            </div>

            {/* GLUCOSE */}

            <div>

              <div className="flex justify-between mb-2">
                <label>Glucose</label>
                <span>{formData.glucose}</span>
              </div>

              <input
                type="range"
                min="0"
                max="300"
                name="glucose"
                value={formData.glucose}
                onChange={handleChange}
                className="w-full"
              />

            </div>

            {/* BLOOD PRESSURE */}

            <div>

              <div className="flex justify-between mb-2">
                <label>Blood Pressure</label>
                <span>{formData.blood_pressure}</span>
              </div>

              <input
                type="range"
                min="0"
                max="200"
                name="blood_pressure"
                value={formData.blood_pressure}
                onChange={handleChange}
                className="w-full"
              />

            </div>

            {/* BMI */}

            <div>

              <div className="flex justify-between mb-2">
                <label>BMI</label>
                <span>{formData.bmi}</span>
              </div>

              <input
                type="range"
                min="0"
                max="70"
                name="bmi"
                value={formData.bmi}
                onChange={handleChange}
                className="w-full"
              />

            </div>

            {/* INSULIN */}

            <div>

              <div className="flex justify-between mb-2">
                <label>Insulin</label>
                <span>{formData.insulin}</span>
              </div>

              <input
                type="range"
                min="0"
                max="900"
                name="insulin"
                value={formData.insulin}
                onChange={handleChange}
                className="w-full"
              />

            </div>

            {/* PREGNANCIES */}

            <div>

              <div className="flex justify-between mb-2">
                <label>Pregnancies</label>
                <span>{formData.pregnancies}</span>
              </div>

              <input
                type="range"
                min="0"
                max="20"
                name="pregnancies"
                value={formData.pregnancies}
                onChange={handleChange}
                className="w-full"
              />

            </div>

            {/* PEDIGREE */}

            <div>

              <label className="block mb-3">
                Diabetes Pedigree Function
              </label>

              <input
                type="number"
                step="0.01"
                min="0"
                max="3"
                name="diabetes_pedigree_function"
                value={formData.diabetes_pedigree_function}
                onChange={handleChange}
                className="bg-[#0f172a] p-4 rounded-2xl outline-none w-full"
              />

            </div>

            {/* ERROR */}

            {
              error &&
              <div className="bg-red-500/20 border border-red-500/30 text-red-300 p-4 rounded-2xl">
                {error}
              </div>
            }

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
                "Analyze Diabetes Risk"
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
                      ? "Immediate glucose monitoring recommended."
                      : result.risk_level === "Moderate"
                      ? "Routine diabetes monitoring advised."
                      : "Diabetes risk currently appears stable."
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

                    {
                      result.risk_level === "High"
                      &&
                      <>
                        <li>
                          • Immediate medical consultation recommended
                        </li>

                        <li>
                          • Strict glucose monitoring advised
                        </li>

                        <li>
                          • Reduce sugar intake immediately
                        </li>

                        <li>
                          • Daily physical activity required
                        </li>
                      </>
                    }

                    {
                      result.risk_level === "Moderate"
                      &&
                      <>
                        <li>
                          • Maintain balanced diet
                        </li>

                        <li>
                          • Monitor glucose weekly
                        </li>

                        <li>
                          • Increase exercise frequency
                        </li>

                        <li>
                          • Improve sleep cycle
                        </li>
                      </>
                    }

                    {
                      result.risk_level === "Low"
                      &&
                      <>
                        <li>
                          • Continue healthy lifestyle
                        </li>

                        <li>
                          • Maintain regular exercise
                        </li>

                        <li>
                          • Annual health checkup advised
                        </li>

                        <li>
                          • Balanced diet recommended
                        </li>
                      </>
                    }

                  </ul>

                </div>

                {/* PDF */}

                <div className="flex justify-end">

                  <DownloadReport
                    disease="Diabetes"
                    result={result}
                    formData={formData}
                  />

                </div>

              </div>
              :
              <div className="h-full flex items-center justify-center text-gray-500 text-2xl">

                Submit patient data for AI analysis

              </div>
            }

          </div>

        </div>

      </div>

    </div>
  );
}

export default Diabetes;