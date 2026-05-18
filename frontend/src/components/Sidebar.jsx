import {
  LayoutDashboard,
  Activity,
  Heart,
  Shield,
  FileText,
  BadgeDollarSign,
  LogOut,
  User
} from "lucide-react";

import {
  Link,
  useLocation,
  useNavigate
} from "react-router-dom";

function Sidebar() {

  const location = useLocation();

  const navigate = useNavigate();

  const user = JSON.parse(
    localStorage.getItem("user")
  );

  const menu = [
    {
      name: "Dashboard",
      path: "/dashboard",
      icon: <LayoutDashboard size={20} />
    },
    {
      name: "Diabetes",
      path: "/diabetes",
      icon: <Activity size={20} />
    },
    {
      name: "Heart",
      path: "/heart",
      icon: <Heart size={20} />
    },
    {
      name: "Kidney",
      path: "/kidney",
      icon: <Shield size={20} />
    },
    {
      name: "Insurance",
      path: "/insurance",
      icon: <BadgeDollarSign size={20} />
    },
    {
      name: "Reports & History",
      path: "/reports",
      icon: <FileText size={20} />
    }
  ];

  const logout = () => {

    localStorage.removeItem("user");

    navigate("/");
  };

  return (

    <div className="
      fixed
      left-0
      top-0
      h-screen
      w-[260px]
      bg-[#050b18]
      border-r
      border-white/10
      flex
      flex-col
      justify-between
      z-50
    ">

      <div>

        {/* LOGO */}

        <div className="p-6 border-b border-white/10">

          <Link to="/dashboard">

            <h1 className="text-3xl font-bold text-cyan-400 cursor-pointer">
              MediSense AI
            </h1>

          </Link>

        </div>


        {/* MENU */}

        <div className="px-4 space-y-3">

          {
            menu.map((item) => (

              <Link
                key={item.name}
                to={item.path}
                className={`
                  flex
                  items-center
                  gap-4
                  px-5
                  py-4
                  rounded-2xl
                  transition
                  text-lg

                  ${
                    location.pathname === item.path
                    ?
                    "bg-cyan-500 text-white shadow-lg shadow-cyan-500/20"
                    :
                    "bg-white/5 hover:bg-white/10"
                  }
                `}
              >

                {item.icon}

                {item.name}

              </Link>

            ))
          }

        </div>

      </div>
      
            <div className="p-5 space-y-4">

              {/* PROFILE */}

              <Link
                to="/profile"
                className="
                  w-full
                  flex
                  items-center
                  justify-center
                  gap-3
                  bg-white/5
                  hover:bg-white/10
                  border
                  border-white/10
                  p-4
                  rounded-2xl
                  transition
                "
              >

                <User size={20} />

                {user?.name || "Profile"}

              </Link>

              {/* LOGOUT */}

              <button
                onClick={logout}
                className="
                  w-full
                  flex
                  items-center
                  justify-center
                  gap-3
                  bg-red-500/20
                  hover:bg-red-500/30
                  border
                  border-red-500/20
                  p-4
                  rounded-2xl
                  transition
                "
              >

                <LogOut size={20} />

                Logout

              </button>

            </div>

    </div>
  );
}

export default Sidebar;