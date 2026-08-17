import logo from "../assets/logo.png";
import { useNavigate } from "react-router-dom";
import { FaApple } from "react-icons/fa";

function RecruiterSidebar() {

    const navigate = useNavigate();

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

                    <h1 className="text-[22px] font-extrabold whitespace-nowrap">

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


            {/* ============================
                Navigation
            ============================ */}

            <div className="mt-6 px-4 flex-1 overflow-y-auto">

                <ul className="space-y-2">

                    {/* Dashboard */}

                    <li
                        onClick={() => navigate("/recruiter")}
                        className="
                            px-4 py-3
                            rounded-xl
                            bg-blue-100
                            dark:bg-blue-950
                            text-blue-700
                            dark:text-blue-400
                            font-semibold
                            cursor-pointer
                            hover:bg-blue-200
                            dark:hover:bg-blue-900
                            transition
                        "
                    >
                        🏠 Dashboard
                    </li>


                    {/* Post Job */}

                    <li
                        onClick={() => navigate("/post-job")}
                        className="
                            px-4 py-3
                            rounded-xl
                            text-slate-700
                            dark:text-slate-200
                            hover:bg-blue-100
                            dark:hover:bg-slate-800
                            cursor-pointer
                            transition
                        "
                    >
                        ➕ Post Job
                    </li>


                    {/* My Jobs */}

                    <li
                        onClick={() => navigate("/my-jobs")}
                        className="
                            px-4 py-3
                            rounded-xl
                            text-slate-700
                            dark:text-slate-200
                            hover:bg-blue-100
                            dark:hover:bg-slate-800
                            cursor-pointer
                            transition
                        "
                    >
                        💼 My Jobs
                    </li>


                    {/* Scheduled Interviews */}

                    <li
                        onClick={() => navigate("/scheduled-interviews")}
                        className="
                            px-4 py-3
                            rounded-xl
                            text-slate-700
                            dark:text-slate-200
                            hover:bg-blue-100
                            dark:hover:bg-slate-800
                            cursor-pointer
                            transition
                        "
                    >
                        📅 Scheduled Interviews
                    </li>


                    {/* Help */}

                    <li
                        onClick={() => navigate("/help")}
                        className="
                            px-4 py-3
                            rounded-xl
                            text-slate-700
                            dark:text-slate-200
                            hover:bg-blue-100
                            dark:hover:bg-slate-800
                            cursor-pointer
                            transition
                        "
                    >
                        🛟 Help
                    </li>


                    {/* About */}

                    <li
                        onClick={() => navigate("/about")}
                        className="
                            px-4 py-3
                            rounded-xl
                            text-slate-700
                            dark:text-slate-200
                            hover:bg-blue-100
                            dark:hover:bg-slate-800
                            cursor-pointer
                            transition
                        "
                    >
                        ℹ️ About TalentSync
                    </li>

                </ul>

            </div>


            {/* ============================
                Bottom Section
            ============================ */}

            <div className="px-4 pb-5 shrink-0">

                <div className="
                    border-t
                    border-blue-300
                    dark:border-slate-700
                    pt-4
                ">


                    {/* Download App */}

                    <p className="
                        text-sm
                        font-semibold
                        text-slate-700
                        dark:text-slate-200
                        mb-3
                    ">
                        📱 Download TalentSync
                    </p>


                    <div className="flex gap-2">

                        {/* Google Play */}

                        <button
                            className="
                                flex
                                items-center
                                gap-2
                                bg-[#292929]
                                text-white
                                border
                                border-slate-500
                                rounded-lg
                                px-2
                                py-2
                                hover:bg-black
                                transition
                            "
                        >

                            <svg
                                width="22"
                                height="22"
                                viewBox="0 0 24 24"
                                fill="none"
                                xmlns="http://www.w3.org/2000/svg"
                            >

                                <path
                                    d="M3.5 2.8C3.18 3.15 3 3.7 3 4.45V19.55C3 20.3 3.18 20.85 3.5 21.2L3.62 21.32L12.1 12.84V11.16L3.62 2.68L3.5 2.8Z"
                                    fill="#00A8FF"
                                />

                                <path
                                    d="M14.92 15.66L12.1 12.84V11.16L14.92 8.34L18.3 10.27L18.8 10.56C19.35 10.87 19.35 11.69 18.8 12L18.3 12.29L14.92 15.66Z"
                                    fill="#00C853"
                                />

                                <path
                                    d="M14.92 8.34L12.1 11.16L3.62 2.68C4.02 2.25 4.67 2.2 5.42 2.62L14.92 8.34Z"
                                    fill="#FFD600"
                                />

                                <path
                                    d="M14.92 15.66L5.42 21.38C4.67 21.8 4.02 21.75 3.62 21.32L12.1 12.84L14.92 15.66Z"
                                    fill="#FF3D00"
                                />

                            </svg>

                            <div className="text-left leading-none">

                                <p className="text-[6px]">
                                    GET IT ON
                                </p>

                                <p className="text-xs font-semibold">
                                    Google Play
                                </p>

                            </div>

                        </button>


                        {/* App Store */}

                        <button
                            className="
                                flex
                                items-center
                                gap-2
                                bg-[#292929]
                                text-white
                                border
                                border-slate-500
                                rounded-lg
                                px-2
                                py-2
                                hover:bg-black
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


                    {/* Logout */}

                    <div
                        onClick={handleLogout}
                        className="
                            mt-4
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

                </div>

            </div>

        </aside>

    );

}

export default RecruiterSidebar;