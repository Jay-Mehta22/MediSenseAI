import { useState } from "react";
import API from "../services/api";

function Login() {

  const [isSignup, setIsSignup] = useState(false);

  const [formData, setFormData] = useState({
    name: "",
    email: "",
    password: ""
  });

  const handleChange = (e) => {

    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = async () => {

    try {

      if (isSignup) {

        const response = await API.post(
          "/signup",
          formData
        );

        alert(response.data.message);

        setIsSignup(false);

      } else {

        const response = await API.post(
          "/login",
          formData
        );

        localStorage.setItem(
          "user",
          JSON.stringify(response.data)
        );

        window.location.href = "/dashboard";
      }

    } catch (err) {

      console.log(err);

      alert(
        err.response?.data?.detail ||
        "Something went wrong"
      );
    }
  };

  return (

    <div className="min-h-screen bg-gradient-to-br from-[#040816] to-[#07111f] flex items-center justify-center text-white">

      <div className="bg-white/5 backdrop-blur-xl border border-white/10 rounded-3xl p-10 w-[420px]">

        <h1 className="text-5xl font-bold mb-10 text-center">

          {
            isSignup
            ?
            "Create Account"
            :
            "Welcome Back"
          }

        </h1>

        <div className="space-y-5">

          {
            isSignup &&
            <input
              type="text"
              name="name"
              placeholder="Full Name"
              onChange={handleChange}
              className="bg-[#0f172a] p-4 rounded-2xl w-full outline-none"
            />
          }

          <input
            type="email"
            name="email"
            placeholder="Email"
            onChange={handleChange}
            className="bg-[#0f172a] p-4 rounded-2xl w-full outline-none"
          />

          <input
            type="password"
            name="password"
            placeholder="Password"
            onChange={handleChange}
            className="bg-[#0f172a] p-4 rounded-2xl w-full outline-none"
          />

          <button
            onClick={handleSubmit}
            className="w-full bg-cyan-500 hover:bg-cyan-400 transition p-4 rounded-2xl text-xl font-semibold"
          >

            {
              isSignup
              ?
              "Signup"
              :
              "Login"
            }

          </button>

          <button
            onClick={() => setIsSignup(!isSignup)}
            className="w-full text-cyan-400 mt-3"
          >

            {
              isSignup
              ?
              "Already have an account?"
              :
              "Create new account"
            }

          </button>

        </div>

      </div>

    </div>
  );
}

export default Login;