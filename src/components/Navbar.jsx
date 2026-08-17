import { useEffect, useState } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import api from "../services/api";

function Navbar() {

    const [user, setUser] = useState(null);

    const [notifications, setNotifications] = useState([]);

    const [showNotifications, setShowNotifications] =
        useState(false);


    // =====================================================
    // DARK MODE
    // =====================================================

    const [darkMode, setDarkMode] = useState(() => {

        return localStorage.getItem("theme") === "dark";

    });


    const location = useLocation();

    const navigate = useNavigate();


    // =====================================================
    // APPLY DARK MODE
    // =====================================================

    useEffect(() => {

        if (darkMode) {

            document.documentElement.classList.add("dark");

            localStorage.setItem("theme", "dark");

        } else {

            document.documentElement.classList.remove("dark");

            localStorage.setItem("theme", "light");

        }

    }, [darkMode]);


    // =====================================================
    // FETCH PROFILE
    // =====================================================

    useEffect(() => {

        const fetchProfile = async () => {

            try {

                const token =
                    localStorage.getItem("token");

                if (!token) return;


                const response = await api.get(
                    "/api/user/profile",
                    {
                        headers: {
                            Authorization:
                                `Bearer ${token}`,
                        },
                    }
                );


                setUser(response.data);

            } catch (error) {

                console.log(error);

            }

        };


        fetchProfile();

    }, []);


    // =====================================================
    // FETCH NOTIFICATIONS
    // =====================================================

    const fetchNotifications = async () => {

        try {

            const token =
                localStorage.getItem("token");

            if (!token) return;


            const response = await api.get(
                "/api/notifications",
                {
                    headers: {
                        Authorization:
                            `Bearer ${token}`,
                    },
                }
            );


            setNotifications(response.data);

        } catch (error) {

            console.log(error);

        }

    };


    // =====================================================
    // LOAD NOTIFICATIONS
    // =====================================================

    useEffect(() => {

        fetchNotifications();


        const interval = setInterval(
            fetchNotifications,
            30000
        );


        return () => {

            clearInterval(interval);

        };

    }, []);


    // =====================================================
    // PAGE TITLE
    // =====================================================

    const getTitle = () => {

        switch (location.pathname) {

            case "/candidate":
                return "Dashboard";

            case "/jobs":
                return "Browse Jobs";

            case "/profile":
                return "My Profile";

            case "/my-applications":
                return "My Applications";

            case "/my-resume":
                return "My Resume";

            case "/my-interviews":
                return "My Interviews";

            case "/recruiter":
                return "Recruiter Dashboard";

            case "/post-job":
                return "Post Job";

            case "/my-jobs":
                return "My Jobs";

            case "/scheduled-interviews":
                return "Scheduled Interviews";

            case "/admin":
                return "Admin Dashboard";

            case "/admin/users":
                return "User Management";

            case "/admin/jobs":
                return "Job Management";

            case "/admin/applications":
                return "Applications";

            case "/admin/interviews":
                return "Interviews";

            case "/admin/offers":
                return "Offers";

            case "/admin/notifications":
                return "Notifications";

            case "/admin/profile":
                return "Admin Profile";

            default:
                return "TalentSync";

        }

    };


    // =====================================================
    // UNREAD COUNT
    // =====================================================

    const unreadCount =
        notifications.filter(
            (notification) =>
                !notification.readStatus
        ).length;


    // =====================================================
    // NOTIFICATION CLICK
    // =====================================================

    const handleNotificationClick =
        async (notification) => {

            try {

                const token =
                    localStorage.getItem("token");


                await api.put(
                    `/api/notifications/${notification.id}/read`,
                    {},
                    {
                        headers: {
                            Authorization:
                                `Bearer ${token}`,
                        },
                    }
                );


                setNotifications((previous) =>

                    previous.map((item) =>

                        item.id === notification.id

                            ? {
                                ...item,
                                readStatus: true,
                            }

                            : item

                    )

                );


                setShowNotifications(false);


                // INTERVIEW

                if (
                    notification.type ===
                    "INTERVIEW"
                ) {

                    navigate("/my-interviews");

                    return;

                }


                // OFFER

                if (
                    notification.type ===
                    "OFFER"
                ) {

                    navigate(
                        `/my-offer-letter/${notification.referenceId}`
                    );

                    return;

                }

            } catch (error) {

                console.log(error);

            }

        };


    // =====================================================
    // UI
    // =====================================================

    return (

        <header
            className="
                h-20
                bg-white
                dark:bg-slate-900
                border-b
                border-blue-100
                dark:border-slate-700
                flex
                items-center
                justify-between
                px-10
                shrink-0
            "
        >


            {/* PAGE TITLE */}

            <h2
                className="
                    text-4xl
                    font-bold
                    text-slate-900
                    dark:text-white
                "
            >

                {getTitle()}

            </h2>


            {/* RIGHT SIDE */}

            <div
                className="
                    flex
                    items-center
                    gap-5
                "
            >


                {/* =================================================
                    DARK MODE BUTTON
                ================================================= */}

                <button
                    onClick={() =>
                        setDarkMode(
                            (previous) =>
                                !previous
                        )
                    }
                    title={
                        darkMode
                            ? "Switch to Light Mode"
                            : "Switch to Dark Mode"
                    }
                    className="
                        w-11
                        h-11
                        rounded-full
                        bg-slate-100
                        dark:bg-slate-800
                        hover:bg-blue-100
                        dark:hover:bg-slate-700
                        flex
                        items-center
                        justify-center
                        text-xl
                        cursor-pointer
                    "
                >

                    {darkMode
                        ? "☀️"
                        : "🌙"
                    }

                </button>


                {/* =================================================
                    NOTIFICATION
                ================================================= */}

                <div className="relative">

                    <button
                        onClick={() =>
                            setShowNotifications(
                                (previous) =>
                                    !previous
                            )
                        }
                        className="
                            relative
                            w-11
                            h-11
                            rounded-full
                            bg-slate-100
                            dark:bg-slate-800
                            hover:bg-blue-100
                            dark:hover:bg-slate-700
                            flex
                            items-center
                            justify-center
                            text-xl
                            cursor-pointer
                        "
                    >

                        🔔


                        {unreadCount > 0 && (

                            <span
                                className="
                                    absolute
                                    -top-1
                                    -right-1
                                    bg-red-500
                                    text-white
                                    text-[10px]
                                    font-bold
                                    w-5
                                    h-5
                                    rounded-full
                                    flex
                                    items-center
                                    justify-center
                                "
                            >

                                {unreadCount}

                            </span>

                        )}

                    </button>


                    {/* =================================================
                        NOTIFICATION DROPDOWN
                    ================================================= */}

                    {showNotifications && (

                        <div
                            className="
                                absolute
                                right-0
                                top-14
                                w-96
                                bg-white
                                dark:bg-slate-800
                                rounded-2xl
                                shadow-xl
                                border
                                border-slate-200
                                dark:border-slate-700
                                z-50
                                overflow-hidden
                            "
                        >


                            {/* HEADER */}

                            <div
                                className="
                                    px-5
                                    py-4
                                    border-b
                                    border-slate-200
                                    dark:border-slate-700
                                    flex
                                    justify-between
                                    items-center
                                "
                            >

                                <h3
                                    className="
                                        text-lg
                                        font-bold
                                        text-slate-800
                                        dark:text-white
                                    "
                                >

                                    🔔 Notifications

                                </h3>


                                {unreadCount > 0 && (

                                    <span
                                        className="
                                            text-xs
                                            text-blue-600
                                            dark:text-blue-400
                                            font-semibold
                                        "
                                    >

                                        {unreadCount} New

                                    </span>

                                )}

                            </div>


                            {/* NOTIFICATIONS */}

                            <div
                                className="
                                    max-h-96
                                    overflow-y-auto
                                "
                            >

                                {notifications.length === 0 ? (

                                    <div className="p-8 text-center">

                                        <p
                                            className="
                                                text-slate-400
                                            "
                                        >

                                            🔕 No notifications

                                        </p>

                                    </div>

                                ) : (

                                    notifications.map(
                                        (notification) => (

                                            <div
                                                key={
                                                    notification.id
                                                }
                                                onClick={() =>
                                                    handleNotificationClick(
                                                        notification
                                                    )
                                                }
                                                className={`
                                                    px-5
                                                    py-4
                                                    border-b
                                                    border-slate-100
                                                    dark:border-slate-700
                                                    cursor-pointer
                                                    hover:bg-blue-50
                                                    dark:hover:bg-slate-700
                                                    ${
                                                        !notification.readStatus
                                                            ? "bg-blue-50 dark:bg-slate-700/50"
                                                            : ""
                                                    }
                                                `}
                                            >

                                                <div
                                                    className="
                                                        flex
                                                        gap-3
                                                    "
                                                >

                                                    <div
                                                        className="
                                                            text-2xl
                                                        "
                                                    >

                                                        {
                                                            notification.type ===
                                                            "INTERVIEW"
                                                                ? "📅"
                                                                : "🎉"
                                                        }

                                                    </div>


                                                    <div
                                                        className="
                                                            flex-1
                                                        "
                                                    >

                                                        <div
                                                            className="
                                                                flex
                                                                justify-between
                                                            "
                                                        >

                                                            <h4
                                                                className="
                                                                    font-bold
                                                                    text-slate-800
                                                                    dark:text-white
                                                                "
                                                            >

                                                                {
                                                                    notification.title
                                                                }

                                                            </h4>


                                                            {!notification.readStatus && (

                                                                <span
                                                                    className="
                                                                        w-2
                                                                        h-2
                                                                        bg-blue-600
                                                                        rounded-full
                                                                        mt-2
                                                                    "
                                                                />

                                                            )}

                                                        </div>


                                                        <p
                                                            className="
                                                                text-sm
                                                                text-slate-500
                                                                dark:text-slate-300
                                                                mt-1
                                                            "
                                                        >

                                                            {
                                                                notification.message
                                                            }

                                                        </p>


                                                        <p
                                                            className="
                                                                text-xs
                                                                text-slate-400
                                                                mt-2
                                                            "
                                                        >

                                                            {
                                                                notification.createdAt
                                                                    ? new Date(
                                                                        notification.createdAt
                                                                    ).toLocaleString()
                                                                    : ""
                                                            }

                                                        </p>

                                                    </div>

                                                </div>

                                            </div>

                                        )
                                    )

                                )}

                            </div>


                            {/* FOOTER */}

                            <div
                                className="
                                    px-5
                                    py-3
                                    text-center
                                    border-t
                                    border-slate-200
                                    dark:border-slate-700
                                "
                            >

                                <button
                                    onClick={() =>
                                        setShowNotifications(
                                            false
                                        )
                                    }
                                    className="
                                        text-blue-600
                                        dark:text-blue-400
                                        font-semibold
                                        text-sm
                                        hover:underline
                                    "
                                >

                                    Close

                                </button>

                            </div>

                        </div>

                    )}

                </div>


                {/* USER NAME */}

                <h3
                    className="
                        text-xl
                        font-semibold
                        text-slate-700
                        dark:text-slate-200
                    "
                >

                    {user
                        ? user.name
                        : "User"
                    }

                </h3>

            </div>

        </header>

    );

}

export default Navbar;