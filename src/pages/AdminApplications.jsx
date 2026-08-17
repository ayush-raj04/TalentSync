import { useEffect, useState } from "react";
import {
    ClipboardList,
    UserRound,
    BriefcaseBusiness,
    MapPin,
    CalendarDays,
    FileText,
    Search
} from "lucide-react";

import AdminLayout from "../components/AdminLayout";
import api from "../services/api";

function AdminApplications() {

    const [applications, setApplications] = useState([]);

    const [loading, setLoading] = useState(true);

    const [search, setSearch] = useState("");


    // ============================
    // Fetch Applications
    // ============================

    useEffect(() => {

        const fetchApplications = async () => {

            try {

                const token = localStorage.getItem("token");

                const response = await api.get(
                    "/api/admin/applications",
                    {
                        headers: {
                            Authorization: `Bearer ${token}`,
                        },
                    }
                );

                setApplications(response.data);

            } catch (error) {

                console.log("Applications Error:", error);

            } finally {

                setLoading(false);

            }

        };

        fetchApplications();

    }, []);


    // ============================
    // Search
    // ============================

    const filteredApplications = applications.filter((application) => {

        const candidateName =
            application.candidate?.name?.toLowerCase() || "";

        const candidateEmail =
            application.candidate?.email?.toLowerCase() || "";

        const jobTitle =
            application.job?.title?.toLowerCase() || "";

        const company =
            application.job?.company?.toLowerCase() || "";

        const searchText =
            search.toLowerCase();

        return (
            candidateName.includes(searchText) ||
            candidateEmail.includes(searchText) ||
            jobTitle.includes(searchText) ||
            company.includes(searchText)
        );

    });


    // ============================
    // Status Style
    // ============================

    const getStatusStyle = (status) => {

        switch (status) {

            case "APPLIED":
                return "bg-blue-50 text-blue-600";

            case "SHORTLISTED":
                return "bg-yellow-50 text-yellow-600";

            case "SELECTED":
                return "bg-green-50 text-green-600";

            case "REJECTED":
                return "bg-red-50 text-red-600";

            default:
                return "bg-slate-100 text-slate-600";

        }

    };


    return (

        <AdminLayout>

            {/* ============================
                Heading
            ============================ */}

            <div className="mb-8">

                <div className="flex items-center gap-3">

                    <div className="w-14 h-14 rounded-2xl bg-blue-50 flex items-center justify-center">

                        <ClipboardList
                            size={30}
                            className="text-blue-600"
                        />

                    </div>

                    <div>

                        <h1 className="text-4xl font-bold text-slate-800">
                            Applications
                        </h1>

                        <p className="text-slate-500 mt-1">
                            View and monitor all job applications on TalentSync.
                        </p>

                    </div>

                </div>

            </div>


            {/* ============================
                Search
            ============================ */}

            <div className="bg-white rounded-2xl border border-slate-200 shadow-sm p-5 mb-6">

                <div className="relative">

                    <Search
                        size={20}
                        className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400"
                    />

                    <input
                        type="text"
                        value={search}
                        onChange={(e) => setSearch(e.target.value)}
                        placeholder="Search candidate, email, job or company..."
                        className="w-full h-12 rounded-xl border border-slate-300 pl-12 pr-4 outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
                    />

                </div>

            </div>


            {/* ============================
                Applications
            ============================ */}

            <div className="bg-white rounded-2xl border border-slate-200 shadow-sm overflow-hidden">

                <div className="px-6 py-5 border-b border-slate-200">

                    <div className="flex justify-between items-center">

                        <div>

                            <h2 className="text-xl font-bold text-slate-800">
                                All Applications
                            </h2>

                            <p className="text-sm text-slate-500 mt-1">
                                {filteredApplications.length} application
                                {filteredApplications.length !== 1 ? "s" : ""}
                            </p>

                        </div>

                    </div>

                </div>


                {/* Loading */}

                {loading && (

                    <div className="p-10 text-center text-slate-500">

                        Loading applications...

                    </div>

                )}


                {/* Empty */}

                {!loading && filteredApplications.length === 0 && (

                    <div className="p-12 text-center">

                        <div className="w-16 h-16 mx-auto rounded-2xl bg-slate-100 flex items-center justify-center">

                            <ClipboardList
                                size={30}
                                className="text-slate-400"
                            />

                        </div>

                        <h3 className="text-xl font-semibold text-slate-700 mt-4">

                            No Applications Found

                        </h3>

                        <p className="text-slate-500 mt-2">

                            There are currently no applications to display.

                        </p>

                    </div>

                )}


                {/* Applications List */}

                {!loading && filteredApplications.length > 0 && (

                    <div className="divide-y divide-slate-200">

                        {filteredApplications.map((application) => (

                            <div
                                key={application.id}
                                className="p-6 hover:bg-slate-50 transition"
                            >

                                <div className="grid grid-cols-1 lg:grid-cols-4 gap-6 items-center">


                                    {/* ================= Candidate ================= */}

                                    <div>

                                        <div className="flex items-center gap-3">

                                            <div className="w-11 h-11 rounded-xl bg-purple-50 flex items-center justify-center">

                                                <UserRound
                                                    size={22}
                                                    className="text-purple-600"
                                                />

                                            </div>

                                            <div>

                                                <p className="font-semibold text-slate-800">

                                                    {application.candidate?.name || "Unknown Candidate"}

                                                </p>

                                                <p className="text-sm text-slate-500">

                                                    {application.candidate?.email || "No email"}

                                                </p>

                                            </div>

                                        </div>

                                    </div>


                                    {/* ================= Job ================= */}

                                    <div>

                                        <div className="flex items-center gap-2">

                                            <BriefcaseBusiness
                                                size={18}
                                                className="text-blue-600"
                                            />

                                            <p className="font-semibold text-slate-800">

                                                {application.job?.title || "Unknown Job"}

                                            </p>

                                        </div>

                                        <p className="text-sm text-slate-500 ml-6">

                                            {application.job?.company || "Unknown Company"}

                                        </p>

                                    </div>


                                    {/* ================= Location / Date ================= */}

                                    <div className="space-y-2">

                                        <div className="flex items-center gap-2 text-sm text-slate-500">

                                            <MapPin
                                                size={16}
                                                className="text-slate-400"
                                            />

                                            {application.job?.location || "Not specified"}

                                        </div>

                                        <div className="flex items-center gap-2 text-sm text-slate-500">

                                            <CalendarDays
                                                size={16}
                                                className="text-slate-400"
                                            />

                                            {application.appliedDate || "N/A"}

                                        </div>

                                    </div>


                                    {/* ================= Status ================= */}

                                    <div className="flex lg:justify-end items-center gap-3">

                                        <span
                                            className={`px-4 py-2 rounded-full text-sm font-semibold ${getStatusStyle(
                                                application.status
                                            )}`}
                                        >

                                            {application.status || "UNKNOWN"}

                                        </span>


                                        {application.resumePath && (

                                            <div
                                                className="w-10 h-10 rounded-xl bg-blue-50 flex items-center justify-center"
                                                title="Resume Available"
                                            >

                                                <FileText
                                                    size={19}
                                                    className="text-blue-600"
                                                />

                                            </div>

                                        )}

                                    </div>

                                </div>

                            </div>

                        ))}

                    </div>

                )}

            </div>

        </AdminLayout>

    );

}

export default AdminApplications;