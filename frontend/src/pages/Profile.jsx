import Sidebar from "../components/Sidebar";

function Profile() {

  const user = JSON.parse(
    localStorage.getItem("user")
  );

  return (

    <div className="min-h-screen bg-gradient-to-br from-[#040816] to-[#07111f] text-white">

      <Sidebar />

      <div className="lg:ml-[280px] p-6 md:p-10">

        <h1 className="text-5xl font-bold mb-3">
          My Profile
        </h1>

        <p className="text-gray-400 mb-10">
          User account information
        </p>

        <div className="
          max-w-2xl
          bg-white/5
          border
          border-white/10
          rounded-3xl
          p-10
        ">

          <div className="space-y-8">

            <div>

              <p className="text-gray-400 mb-2">
                Full Name
              </p>

              <h2 className="text-3xl font-bold">
                {user?.name || "User"}
              </h2>

            </div>

            <div>

              <p className="text-gray-400 mb-2">
                Email Address
              </p>

              <h2 className="text-2xl">
                {user?.email || "-"}
              </h2>

            </div>

            <div>

              <p className="text-gray-400 mb-2">
                Contact Number
              </p>

              <h2 className="text-2xl">
                {user?.phone || "Not Added"}
              </h2>

            </div>

          </div>

        </div>

      </div>

    </div>
  );
}

export default Profile;