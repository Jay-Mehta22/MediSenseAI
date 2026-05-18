import { useState } from "react";
import Sidebar from "../components/Sidebar";

function Insurance() {

  const [formData, setFormData] = useState({
    age: 25,
    bmi: 22,
    smoker: "no",
    exercise: "yes",
    diseaseRisk: 20
  });

  const [result, setResult] = useState(null);

  const handleChange = (e) => {

    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const calculateInsurance = () => {

    let premium = 5000;

    premium += formData.age * 120;

    premium += formData.bmi * 80;

    premium += formData.diseaseRisk * 150;

    if (formData.smoker === "yes") {
      premium += 10000;
    }

    if (formData.exercise === "no") {
      premium += 5000;
    }

    const yearly = Math.round(premium);

    const monthly = Math.round(yearly / 12);

    let category = "Low Risk";

    if (yearly > 35000) {
      category = "High Risk";
    }

    else if (yearly > 20000) {
      category = "Moderate Risk";
    }

    setResult({
      yearly,
      monthly,
      category
    });
  };

  return (

    <div className="min-h-screen bg-gradient-to-br from-[#040816] to-[#07111f] text-white">

      <Sidebar />

      <div className="lg:ml-[260px] p-6 md:p-10">

        <h1 className="text-5xl font-bold mb-3">
          Insurance Analytics
        </h1>

        <p className="text-gray-400 mb-10">
          AI-powered health insurance premium estimation
        </p>

        <div className="grid grid-cols-1 xl:grid-cols-2 gap-8">

          {/* LEFT */}

          <div className="bg-white/5 backdrop-blur-xl border border-white/10 rounded-3xl p-8">

            <h2 className="text-3xl font-semibold mb-8">
              Insurance Parameters
            </h2>

            <div className="space-y-6">

              <div>

                <label className="block mb-3">
                  Age
                </label>

                <input
                  type="range"
                  min="18"
                  max="80"
                  name="age"
                  value={formData.age}
                  onChange={handleChange}
                  className="w-full"
                />

                <p className="mt-2">
                  {formData.age} Years
                </p>

              </div>

              <div>

                <label className="block mb-3">
                  BMI
                </label>

                <input
                  type="range"
                  min="10"
                  max="50"
                  name="bmi"
                  value={formData.bmi}
                  onChange={handleChange}
                  className="w-full"
                />

                <p className="mt-2">
                  {formData.bmi}
                </p>

              </div>

              <div>

                <label className="block mb-3">
                  Smoking Habit
                </label>

                <select
                  name="smoker"
                  value={formData.smoker}
                  onChange={handleChange}
                  className="bg-[#0f172a] p-4 rounded-2xl w-full"
                >
                  <option value="no">No</option>
                  <option value="yes">Yes</option>
                </select>

              </div>

              <div>

                <label className="block mb-3">
                  Exercise Frequency
                </label>

                <select
                  name="exercise"
                  value={formData.exercise}
                  onChange={handleChange}
                  className="bg-[#0f172a] p-4 rounded-2xl w-full"
                >
                  <option value="yes">Regular Exercise</option>
                  <option value="no">No Exercise</option>
                </select>

              </div>

              <div>

                <label className="block mb-3">
                  Disease Risk Score
                </label>

                <input
                  type="range"
                  min="0"
                  max="100"
                  name="diseaseRisk"
                  value={formData.diseaseRisk}
                  onChange={handleChange}
                  className="w-full"
                />

                <p className="mt-2">
                  {formData.diseaseRisk}%
                </p>

              </div>

              <button
                onClick={calculateInsurance}
                className="w-full bg-cyan-500 hover:bg-cyan-400 transition p-4 rounded-2xl text-xl font-semibold"
              >
                Calculate Insurance Premium
              </button>

            </div>

          </div>

          {/* RIGHT */}

          <div className="bg-white/5 backdrop-blur-xl border border-white/10 rounded-3xl p-8">

            <h2 className="text-3xl font-semibold mb-8">
              Insurance Results
            </h2>

            {
              result
              ?
              <div className="space-y-8">

                <div className="bg-[#0f172a] rounded-3xl p-8 text-center">

                  <h3 className="text-2xl mb-5">
                    Estimated Yearly Premium
                  </h3>

                  <div className="text-7xl font-bold text-cyan-400">
                    ₹ {result.yearly}
                  </div>

                </div>

                <div className="bg-white/5 rounded-3xl p-6">

                  <h3 className="text-2xl font-semibold mb-4">
                    Monthly Premium
                  </h3>

                  <p className="text-5xl font-bold text-green-400">
                    ₹ {result.monthly}
                  </p>

                </div>

                <div className={`
                  p-5 rounded-2xl text-xl font-semibold
                  ${
                    result.category === "High Risk"
                    ?
                    "bg-red-500/20 border border-red-500/30 text-red-300"
                    :
                    result.category === "Moderate Risk"
                    ?
                    "bg-yellow-500/20 border border-yellow-500/30 text-yellow-300"
                    :
                    "bg-green-500/20 border border-green-500/30 text-green-300"
                  }
                `}>

                  Insurance Category:
                  {" "}
                  {result.category}

                </div>

                <div className="bg-white/5 rounded-3xl p-6">

                  <h3 className="text-2xl font-semibold mb-5">
                    AI Recommendations
                  </h3>

                  <ul className="space-y-4 text-gray-300">

                    <li>
                      • Maintain healthy BMI for lower premiums
                    </li>

                    <li>
                      • Regular exercise reduces insurance risk
                    </li>

                    <li>
                      • Avoid smoking for premium benefits
                    </li>

                    <li>
                      • Annual health checkups recommended
                    </li>

                  </ul>

                </div>

              </div>
              :
              <div className="h-full flex items-center justify-center text-gray-500 text-2xl">

                Submit parameters for insurance analysis

              </div>
            }

          </div>

        </div>

      </div>

    </div>
  );
}

export default Insurance;