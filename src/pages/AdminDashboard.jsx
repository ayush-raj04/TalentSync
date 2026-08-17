import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";

import AdminLayout from "../components/AdminLayout";

import {
    Users,
    UserRound,
    BriefcaseBusiness,
    ShieldCheck,
    ArrowRight
} from "lucide-react";

import api from "../services/api";


function AdminDashboard() {

    const navigate = useNavigate();


    // ==========================
    // Dashboard Data
    // ==========================

    const [dashboard, setDashboard] = useState({
        totalUsers: 0,
        candidates: 0,
        recruiters: 0,
        pendingApprovals: 0
    });


    const [loading, setLoading] = useState(true);


    // ==========================
    // Fetch Dashboard
    // ==========================

    useEffect(() => {

        const fetchDashboard = async () => {

            try {

                const token =
                    localStorage.getItem("token");


                const response = await api.get(
                    "/api/dashboard/admin",
                    {
                        headers: {
                            Authorization:
                                `Bearer ${token}`
                        }
                    }
                );


                setDashboard(response.data);


            } catch (error) {

                console.log(
                    "Admin Dashboard Error:",
                    error
                );

            } finally {

                setLoading(false);

            }
        };


        fetchDashboard();

    }, []);


    return (

        <AdminLayout>

            {/* ==========================
                Heading
            ========================== */}

            <div className="mb-10">

                <h1 className="text-4xl font-bold text-slate-800">
                    Welcome Admin 👑
                </h1>

                <p className="text-slate-500 mt-2">
                    Manage TalentSync and monitor the recruitment platform.
                </p>

            </div>


            {/* ==========================
                Statistics
            ========================== */}

            <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-6">


                {/* Total Users */}

                <div className="group bg-white rounded-2xl p-6 border border-slate-200 shadow-sm hover:shadow-md hover:-translate-y-1 transition-all duration-200">

                    <div className="flex items-start justify-between">

                        <div>

                            <p className="text-slate-500 font-medium">
                                Total Users
                            </p>

                            <h2 className="text-4xl font-bold text-slate-800 mt-3">

                                {loading
                                    ? "..."
                                    : dashboard.totalUsers}

                            </h2>

                            <p className="text-xs text-slate-400 mt-2">
                                Registered users
                            </p>

                        </div>


                        <div className="w-12 h-12 rounded-xl bg-blue-50 flex items-center justify-center">

                            <Users
                                size={25}
                                className="text-blue-600"
                            />

                        </div>

                    </div>

                </div>


                {/* Candidates */}

                <div className="group bg-white rounded-2xl p-6 border border-slate-200 shadow-sm hover:shadow-md hover:-translate-y-1 transition-all duration-200">

                    <div className="flex items-start justify-between">

                        <div>

                            <p className="text-slate-500 font-medium">
                                Candidates
                            </p>

                            <h2 className="text-4xl font-bold text-slate-800 mt-3">

                                {loading
                                    ? "..."
                                    : dashboard.candidates}

                            </h2>

                            <p className="text-xs text-slate-400 mt-2">
                                Active candidates
                            </p>

                        </div>


                        <div className="w-12 h-12 rounded-xl bg-green-50 flex items-center justify-center">

                            <UserRound
                                size={25}
                                className="text-green-600"
                            />

                        </div>

                    </div>

                </div>


                {/* Recruiters */}

                <div className="group bg-white rounded-2xl p-6 border border-slate-200 shadow-sm hover:shadow-md hover:-translate-y-1 transition-all duration-200">

                    <div className="flex items-start justify-between">

                        <div>

                            <p className="text-slate-500 font-medium">
                                Recruiters
                            </p>

                            <h2 className="text-4xl font-bold text-slate-800 mt-3">

                                {loading
                                    ? "..."
                                    : dashboard.recruiters}

                            </h2>

                            <p className="text-xs text-slate-400 mt-2">
                                Approved recruiters
                            </p>

                        </div>


                        <div className="w-12 h-12 rounded-xl bg-purple-50 flex items-center justify-center">

                            <BriefcaseBusiness
                                size={25}
                                className="text-purple-600"
                            />

                        </div>

                    </div>

                </div>


                {/* Pending Approvals */}

                <div className="group bg-white rounded-2xl p-6 border border-red-200 shadow-sm hover:shadow-md hover:-translate-y-1 transition-all duration-200">

                    <div className="flex items-start justify-between">

                        <div>

                            <p className="text-slate-500 font-medium">
                                Pending Approvals
                            </p>

                            <h2 className="text-4xl font-bold text-red-600 mt-3">

                                {loading
                                    ? "..."
                                    : dashboard.pendingApprovals}

                            </h2>

                            <p className="text-xs text-slate-400 mt-2">
                                Awaiting admin review
                            </p>

                        </div>


                        <div className="w-12 h-12 rounded-xl bg-red-50 flex items-center justify-center">

                            <ShieldCheck
                                size={25}
                                className="text-red-600"
                            />

                        </div>

                    </div>

                </div>

            </div>


            {/* ==========================
                Admin Management
            ========================== */}

            <div className="mt-10">

                <h2 className="text-2xl font-bold text-slate-800 mb-6">
                    Admin Management
                </h2>


                <div className="grid grid-cols-1 md:grid-cols-3 gap-6">


                    {/* ==========================
                        User Management
                    ========================== */}

                    <div
                        onClick={() =>
                            navigate("/admin/users")
                        }
                        className="group bg-white rounded-2xl p-7 border border-slate-200 shadow-sm hover:shadow-lg hover:-translate-y-1 transition-all duration-200 cursor-pointer"
                    >

                        <div className="flex items-start justify-between">

                            <div className="w-14 h-14 rounded-2xl bg-purple-50 flex items-center justify-center">

                                <Users
                                    size={28}
                                    className="text-purple-600"
                                />

                            </div>


                            <div className="w-9 h-9 rounded-full bg-blue-50 flex items-center justify-center group-hover:bg-blue-600 transition">

                                <ArrowRight
                                    size={18}
                                    className="text-blue-600 group-hover:text-white transition"
                                />

                            </div>

                        </div>


                        <h3 className="text-xl font-bold text-slate-800 mt-5">
                            User Management
                        </h3>

                        <p className="text-slate-500 mt-2 leading-relaxed">
                            Manage candidates and recruiters on TalentSync.
                        </p>

                    </div>


                    {/* ==========================
                        Recruiter Approvals
                    ========================== */}

                    <div
                        onClick={() =>
                            navigate(
                                "/admin/recruiter-approvals"
                            )
                        }
                        className="group bg-white rounded-2xl p-7 border border-red-200 shadow-sm hover:shadow-lg hover:-translate-y-1 transition-all duration-200 cursor-pointer"
                    >

                        <div className="flex items-start justify-between">

                            <div className="w-14 h-14 rounded-2xl bg-red-50 flex items-center justify-center">

                                <ShieldCheck
                                    size={28}
                                    className="text-red-600"
                                />

                            </div>


                            <div className="w-9 h-9 rounded-full bg-red-50 flex items-center justify-center group-hover:bg-red-600 transition">

                                <ArrowRight
                                    size={18}
                                    className="text-red-600 group-hover:text-white transition"
                                />

                            </div>

                        </div>


                        <h3 className="text-xl font-bold text-slate-800 mt-5">
                            Recruiter Approvals
                        </h3>

                        <p className="text-slate-500 mt-2 leading-relaxed">
                            Review and approve recruiters before they can hire.
                        </p>

                    </div>


                    {/* ==========================
                        Job Management
                    ========================== */}

                    <div
                        onClick={() =>
                            navigate("/admin/jobs")
                        }
                        className="group bg-white rounded-2xl p-7 border border-slate-200 shadow-sm hover:shadow-lg hover:-translate-y-1 transition-all duration-200 cursor-pointer"
                    >

                        <div className="flex items-start justify-between">

                            <div className="w-14 h-14 rounded-2xl bg-blue-50 flex items-center justify-center">

                                <BriefcaseBusiness
                                    size={28}
                                    className="text-blue-600"
                                />

                            </div>


                            <div className="w-9 h-9 rounded-full bg-blue-50 flex items-center justify-center group-hover:bg-blue-600 transition">

                                <ArrowRight
                                    size={18}
                                    className="text-blue-600 group-hover:text-white transition"
                                />

                            </div>

                        </div>


                        <h3 className="text-xl font-bold text-slate-800 mt-5">
                            Job Management
                        </h3>

                        <p className="text-slate-500 mt-2 leading-relaxed">
                            Monitor and manage jobs posted on TalentSync.
                        </p>

                    </div>

                </div>

            </div>

        </AdminLayout>

    );
}

export default AdminDashboard;