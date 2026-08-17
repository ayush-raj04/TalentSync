import { useEffect, useState } from "react";
import AdminLayout from "../components/AdminLayout";
import api from "../services/api";
import {
    Bell,
    Mail,
    CalendarDays,
    Gift,
    Clock,
    CheckCircle2,
    Circle
} from "lucide-react";

function AdminNotifications() {

    const [notifications, setNotifications] = useState([]);
    const [loading, setLoading] = useState(true);

    // ============================
    // Fetch Notifications
    // ============================

    const fetchNotifications = async () => {

        try {

            const token = localStorage.getItem("token");

            const response = await api.get(
                "/api/admin/notifications",
                {
                    headers: {
                        Authorization: `Bearer ${token}`,
                    },
                }
            );

            setNotifications(response.data);

        } catch (error) {

            console.log(error);

            alert(
                error.response?.data ||
                "Failed to load notifications"
            );

        } finally {

            setLoading(false);

        }
    };


    useEffect(() => {

        fetchNotifications();

    }, []);


    // ============================
    // Notification Icon
    // ============================

    const getNotificationIcon = (type) => {

        if (type === "INTERVIEW") {

            return (
                <div className="w-12 h-12 rounded-xl bg-blue-50 flex items-center justify-center">
                    <CalendarDays
                        size={24}
                        className="text-blue-600"
                    />
                </div>
            );

        }

        if (type === "OFFER") {

            return (
                <div className="w-12 h-12 rounded-xl bg-green-50 flex items-center justify-center">
                    <Gift
                        size={24}
                        className="text-green-600"
                    />
                </div>
            );

        }

        return (
            <div className="w-12 h-12 rounded-xl bg-purple-50 flex items-center justify-center">
                <Bell
                    size={24}
                    className="text-purple-600"
                />
            </div>
        );
    };


    // ============================
    // Format Date
    // ============================

    const formatDate = (date) => {

        if (!date) {
            return "Unknown date";
        }

        return new Date(date).toLocaleString(
            "en-IN",
            {
                dateStyle: "medium",
                timeStyle: "short",
            }
        );
    };


    // ============================
    // Loading
    // ============================

    if (loading) {

        return (

            <AdminLayout>

                <div className="flex justify-center items-center h-64">

                    <p className="text-lg text-slate-500">
                        Loading notifications...
                    </p>

                </div>

            </AdminLayout>

        );
    }


    return (

        <AdminLayout>

            {/* ==========================
                Heading
            ========================== */}

            <div className="mb-10">

                <div className="flex items-center gap-4">

                    <div className="w-14 h-14 rounded-2xl bg-blue-50 flex items-center justify-center">

                        <Bell
                            size={30}
                            className="text-blue-600"
                        />

                    </div>

                    <div>

                        <h1 className="text-4xl font-bold text-slate-800">
                            Notifications
                        </h1>

                        <p className="text-slate-500 mt-1">
                            Monitor notifications sent across TalentSync.
                        </p>

                    </div>

                </div>

            </div>


            {/* ==========================
                Statistics
            ========================== */}

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">

                {/* Total */}

                <div className="bg-white rounded-2xl p-6 border border-slate-200 shadow-sm">

                    <div className="flex items-center justify-between">

                        <div>

                            <p className="text-slate-500 font-medium">
                                Total Notifications
                            </p>

                            <h2 className="text-3xl font-bold text-slate-800 mt-2">
                                {notifications.length}
                            </h2>

                        </div>

                        <div className="w-12 h-12 rounded-xl bg-blue-50 flex items-center justify-center">

                            <Bell
                                size={24}
                                className="text-blue-600"
                            />

                        </div>

                    </div>

                </div>


                {/* Unread */}

                <div className="bg-white rounded-2xl p-6 border border-red-200 shadow-sm">

                    <div className="flex items-center justify-between">

                        <div>

                            <p className="text-slate-500 font-medium">
                                Unread
                            </p>

                            <h2 className="text-3xl font-bold text-red-600 mt-2">

                                {
                                    notifications.filter(
                                        notification =>
                                            !notification.readStatus
                                    ).length
                                }

                            </h2>

                        </div>

                        <div className="w-12 h-12 rounded-xl bg-red-50 flex items-center justify-center">

                            <Circle
                                size={24}
                                className="text-red-600"
                            />

                        </div>

                    </div>

                </div>


                {/* Read */}

                <div className="bg-white rounded-2xl p-6 border border-green-200 shadow-sm">

                    <div className="flex items-center justify-between">

                        <div>

                            <p className="text-slate-500 font-medium">
                                Read
                            </p>

                            <h2 className="text-3xl font-bold text-green-600 mt-2">

                                {
                                    notifications.filter(
                                        notification =>
                                            notification.readStatus
                                    ).length
                                }

                            </h2>

                        </div>

                        <div className="w-12 h-12 rounded-xl bg-green-50 flex items-center justify-center">

                            <CheckCircle2
                                size={24}
                                className="text-green-600"
                            />

                        </div>

                    </div>

                </div>

            </div>


            {/* ==========================
                Notifications List
            ========================== */}

            <div className="bg-white rounded-2xl border border-slate-200 shadow-sm">

                <div className="px-6 py-5 border-b border-slate-200">

                    <h2 className="text-2xl font-bold text-slate-800">
                        All Notifications
                    </h2>

                    <p className="text-sm text-slate-500 mt-1">
                        Recent notifications generated by TalentSync.
                    </p>

                </div>


                {/* No Notifications */}

                {notifications.length === 0 ? (

                    <div className="p-12 text-center">

                        <div className="w-16 h-16 rounded-2xl bg-slate-100 flex items-center justify-center mx-auto">

                            <Bell
                                size={30}
                                className="text-slate-400"
                            />

                        </div>

                        <h3 className="text-xl font-semibold text-slate-700 mt-5">
                            No Notifications
                        </h3>

                        <p className="text-slate-500 mt-2">
                            There are currently no notifications.
                        </p>

                    </div>

                ) : (

                    <div className="divide-y divide-slate-200">

                        {notifications.map(
                            (notification) => (

                                <div
                                    key={notification.id}
                                    className="p-6 hover:bg-slate-50 transition"
                                >

                                    <div className="flex gap-5">

                                        {/* Icon */}

                                        <div className="shrink-0">

                                            {
                                                getNotificationIcon(
                                                    notification.type
                                                )
                                            }

                                        </div>


                                        {/* Content */}

                                        <div className="flex-1 min-w-0">

                                            <div className="flex justify-between items-start gap-4">

                                                <div>

                                                    <h3 className="text-lg font-bold text-slate-800">

                                                        {notification.title}

                                                    </h3>

                                                    <p className="text-slate-600 mt-1">

                                                        {notification.message}

                                                    </p>

                                                </div>


                                                {/* Read Status */}

                                                <span
                                                    className={
                                                        notification.readStatus
                                                            ? "shrink-0 px-3 py-1 rounded-full bg-green-100 text-green-700 text-xs font-semibold"
                                                            : "shrink-0 px-3 py-1 rounded-full bg-red-100 text-red-700 text-xs font-semibold"
                                                    }
                                                >

                                                    {
                                                        notification.readStatus
                                                            ? "READ"
                                                            : "UNREAD"
                                                    }

                                                </span>

                                            </div>


                                            {/* Details */}

                                            <div className="flex flex-wrap items-center gap-5 mt-4 text-sm text-slate-500">

                                                <div className="flex items-center gap-2">

                                                    <Mail size={16} />

                                                    <span>

                                                        {
                                                            notification
                                                                .candidate
                                                                ?.email ||
                                                            "Candidate unavailable"
                                                        }

                                                    </span>

                                                </div>


                                                <div className="flex items-center gap-2">

                                                    <Clock size={16} />

                                                    <span>

                                                        {
                                                            formatDate(
                                                                notification.createdAt
                                                            )
                                                        }

                                                    </span>

                                                </div>


                                                {notification.type && (

                                                    <span className="px-3 py-1 rounded-lg bg-slate-100 text-slate-600 font-medium">

                                                        {
                                                            notification.type
                                                        }

                                                    </span>

                                                )}

                                            </div>

                                        </div>

                                    </div>

                                </div>

                            )
                        )}

                    </div>

                )}

            </div>

        </AdminLayout>

    );
}

export default AdminNotifications;