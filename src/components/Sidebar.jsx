import logo from "../assets/logo.png";
import { useNavigate } from "react-router-dom";
import { FaApple } from "react-icons/fa";

function Sidebar() {

    const navigate = useNavigate();

    const role = localStorage.getItem("role");

    const handleLogout = () => {

    localStorage.removeItem("token");
    localStorage.removeItem("role");
    localStorage.removeItem("darkMode");

    document.documentElement.classList.remove("dark");

    navigate("/login", { replace: true });
};

    const dashboardPath =
        role === "ADMIN"
            ? "/admin"
            : role === "RECRUITER"
                ? "/recruiter"
                : "/candidate";

    const menuClass = `
        px-4 py-3
        rounded-xl
        text-slate-700
        dark:text-slate-200
        hover:bg-blue-100
        dark:hover:bg-slate-800
        hover:text-blue-700
        dark:hover:text-blue-400
        cursor-pointer
        transition
        duration-200
    `;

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

            {/* ================= LOGO ================= */}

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

                        <span className="text-slate-900 dark:text-white">
                            Talent
                        </span>

                        <span className="text-blue-600">
                            Sync
                        </span>

                    </h1>

                </div>

                <div className="
                    h-px
                    bg-blue-200
                    dark:bg-slate-700
                    mt-6
                " />

            </div>


            {/* ================= MENU ================= */}

            <div className="mt-6 px-4 flex-1 overflow-y-auto">

                <ul className="space-y-2">

                    {/* DASHBOARD */}

                    <li
                        onClick={() => navigate(dashboardPath)}
                        className="
                            px-4
                            py-3
                            rounded-xl
                            bg-blue-600
                            dark:bg-blue-700
                            text-white
                            font-semibold
                            cursor-pointer
                            hover:bg-blue-700
                            dark:hover:bg-blue-600
                            transition
                            duration-200
                        "
                    >
                        🏠 Dashboard
                    </li>


                    {/* ================= CANDIDATE ================= */}

                    {role === "CANDIDATE" && (
                        <>

                            <li
                                onClick={() => navigate("/profile")}
                                className={menuClass}
                            >
                                👤 Profile
                            </li>

                            <li
                                onClick={() => navigate("/my-applications")}
                                className={menuClass}
                            >
                                📋 My Applications
                            </li>

                            <li
                                onClick={() => navigate("/my-resume")}
                                className={menuClass}
                            >
                                📄 My Resume
                            </li>

                            <li
                                onClick={() => navigate("/my-interviews")}
                                className={menuClass}
                            >
                                📅 My Interviews
                            </li>

                            <li
                                onClick={() => navigate("/jobs")}
                                className={menuClass}
                            >
                                💼 Browse Jobs
                            </li>

                            <li
                                onClick={() => navigate("/candidate-help")}
                                className={menuClass}
                            >
                                🛟 Help
                            </li>

                        </>
                    )}


                    {/* ================= RECRUITER ================= */}

                    {role === "RECRUITER" && (
                        <>

                            <li
                                onClick={() => navigate("/post-job")}
                                className={menuClass}
                            >
                                ➕ Post Job
                            </li>

                            <li
                                onClick={() => navigate("/my-jobs")}
                                className={menuClass}
                            >
                                💼 My Jobs
                            </li>

                            <li
                                onClick={() =>
                                    navigate("/scheduled-interviews")
                                }
                                className={menuClass}
                            >
                                📅 Scheduled Interviews
                            </li>

                            <li
                                onClick={() => navigate("/help")}
                                className={menuClass}
                            >
                                🛟 Help
                            </li>

                        </>
                    )}


                    {/* ================= ADMIN ================= */}

                    {role === "ADMIN" && (
                        <>

                            <li
                                onClick={() =>
                                    navigate("/admin/users")
                                }
                                className={menuClass}
                            >
                                👥 User Management
                            </li>

                            <li
                                onClick={() =>
                                    navigate("/admin/recruiter-approvals")
                                }
                                className={menuClass}
                            >
                                🛡️ Recruiter Approvals
                            </li>

                            <li
                                onClick={() =>
                                    navigate("/admin/jobs")
                                }
                                className={menuClass}
                            >
                                💼 Job Management
                            </li>

                            <li
                                onClick={() =>
                                    navigate("/admin/applications")
                                }
                                className={menuClass}
                            >
                                📋 Applications
                            </li>

                            <li
                                onClick={() =>
                                    navigate("/admin/interviews")
                                }
                                className={menuClass}
                            >
                                📅 Interviews
                            </li>

                            <li
                                onClick={() =>
                                    navigate("/admin/offers")
                                }
                                className={menuClass}
                            >
                                🎉 Offers
                            </li>

                            <li
                                onClick={() =>
                                    navigate("/admin/notifications")
                                }
                                className={menuClass}
                            >
                                🔔 Notifications
                            </li>

                        </>
                    )}


                    {/* ================= ABOUT ================= */}

                    <li
                        onClick={() => navigate("/about")}
                        className={menuClass}
                    >
                        ℹ️ About Us
                    </li>

                </ul>

            </div>


            {/* ================= BOTTOM ================= */}

            <div className="px-4 pb-5 shrink-0">

                <div className="
                    border-t
                    border-blue-300
                    dark:border-slate-700
                    pt-4
                ">

                    {/* DOWNLOAD */}

                    <p className="
                        text-sm
                        font-semibold
                        text-slate-700
                        dark:text-white
                        mb-3
                    ">
                        📱 Download TalentSync
                    </p>


                    <div className="flex gap-2 items-center">

                        {/* GOOGLE PLAY */}

                        <a
                            href="#"
                            className="block"
                        >

                            <img
                                src="https://play.google.com/intl/en_us/badges/static/images/badges/en_badge_web_generic.png"
                                alt="Get it on Google Play"
                                className="w-[135px] h-auto"
                            />

                        </a>


                        {/* APP STORE */}

                        <button
                            className="
                                flex
                                items-center
                                gap-2
                                bg-black
                                text-white
                                border
                                border-slate-500
                                rounded-lg
                                px-3
                                py-2
                                hover:bg-slate-900
                                transition
                            "
                        >

                            <FaApple className="text-xl text-white" />

                            <div className="text-left leading-none">

                                <p className="text-[6px]">
                                    Download on the
                                </p>

                                <p className="text-xs font-semibold">
                                    App Store
                                </p>

                            </div>

                        </button>

                    </div>


                    {/* COPYRIGHT */}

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


                    {/* LOGOUT */}

                    <div
                        onClick={handleLogout}
                        className="
                            mt-4
                            px-4
                            py-3
                            rounded-xl
                            text-red-500
                            dark:text-red-400
                            hover:bg-red-50
                            dark:hover:bg-red-950/40
                            cursor-pointer
                            transition
                            text-center
                            font-semibold
                        "
                    >
                        🚪 Logout
                    </div>

                </div>

            </div>

        </aside>
    );
}

export default Sidebar;