import { NavLink, useNavigate } from "react-router-dom";
import logo from "../assets/logo.png";

function AdminSidebar() {

    const navigate = useNavigate();

    const menuItems = [
        {
            name: "Dashboard",
            path: "/admin",
            icon: "🏠"
        },
        {
            name: "User Management",
            path: "/admin/users",
            icon: "👥"
        },
        {
            name: "Recruiter Approvals",
            path: "/admin/recruiter-approvals",
            icon: "🛡️"
        },
        {
            name: "Job Management",
            path: "/admin/jobs",
            icon: "💼"
        },
        {
            name: "Applications",
            path: "/admin/applications",
            icon: "📋"
        },
        {
            name: "Interviews",
            path: "/admin/interviews",
            icon: "📅"
        },
        {
            name: "Offers",
            path: "/admin/offers",
            icon: "🎉"
        },
        {
            name: "Notifications",
            path: "/admin/notifications",
            icon: "🔔"
        },
        {
            name: "Profile",
            path: "/admin/profile",
            icon: "👤"
        }
    ];


   const handleLogout = () => {

    localStorage.removeItem("token");
    localStorage.removeItem("role");
    localStorage.removeItem("darkMode");

    document.documentElement.classList.remove("dark");

    navigate("/login", { replace: true });
};


    return (

        <aside className="
            w-72
            h-screen
            bg-[#BCD9FF]
            dark:bg-slate-900
            border-r
            border-blue-200
            dark:border-slate-700
            flex
            flex-col
            sticky
            top-0
            transition-colors
            duration-300
        ">


            {/* ============================
                Logo
            ============================ */}

            <div className="px-6 pt-8 shrink-0">

                <div className="flex items-center gap-3">

                    <img
                        src={logo}
                        alt="TalentSync Logo"
                        className="w-11 h-11"
                    />

                    <h1 className="
                        text-[22px]
                        font-extrabold
                        whitespace-nowrap
                    ">

                        <span className="
                            text-slate-900
                            dark:text-white
                        ">
                            Talent
                        </span>

                        <span className="text-blue-600">
                            Sync
                        </span>

                    </h1>

                </div>


                <p className="
                    text-sm
                    text-slate-500
                    dark:text-slate-400
                    mt-2
                ">
                    Admin Panel
                </p>


                <div className="
                    h-px
                    bg-blue-200
                    dark:bg-slate-700
                    mt-6
                " />

            </div>


            {/* ============================
                Navigation
            ============================ */}

            <nav className="
                mt-6
                px-4
                flex-1
                overflow-y-auto
            ">

                <div className="space-y-2">

                    {menuItems.map((item) => (

                        <NavLink
                            key={item.path}
                            to={item.path}
                            className={({ isActive }) =>
                                `
                                flex
                                items-center
                                gap-4
                                px-4
                                py-3
                                rounded-xl
                                font-medium
                                transition

                                ${
                                    isActive

                                        ? `
                                            bg-white
                                            dark:bg-slate-800
                                            text-blue-700
                                            dark:text-blue-400
                                            shadow-sm
                                        `

                                        : `
                                            text-slate-700
                                            dark:text-slate-200
                                            hover:bg-white/70
                                            dark:hover:bg-slate-800
                                        `
                                }
                                `
                            }
                        >

                            <span className="text-xl">
                                {item.icon}
                            </span>

                            <span>
                                {item.name}
                            </span>

                        </NavLink>

                    ))}

                </div>

            </nav>


            {/* ============================
                Bottom
            ============================ */}

            <div className="px-4 pb-5 shrink-0">

                <div className="
                    border-t
                    border-blue-300
                    dark:border-slate-700
                    pt-4
                ">


                    {/* Logout */}

                    <div
                        onClick={handleLogout}
                        className="
                            px-4
                            py-3
                            rounded-xl
                            text-red-500
                            hover:bg-red-50
                            dark:hover:bg-red-950
                            cursor-pointer
                            transition
                            text-center
                            font-semibold
                        "
                    >
                        🚪 Logout
                    </div>


                    {/* Copyright */}

                    <p className="
                        text-xs
                        text-slate-500
                        dark:text-slate-400
                        text-center
                        mt-3
                    ">
                        © 2026 TalentSync
                    </p>

                    <p className="
                        text-xs
                        text-slate-500
                        dark:text-slate-400
                        text-center
                    ">
                        All rights reserved.
                    </p>

                </div>

            </div>

        </aside>

    );

}

export default AdminSidebar;