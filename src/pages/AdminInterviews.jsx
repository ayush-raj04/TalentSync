import { useEffect, useState } from "react";

import {
    CalendarDays,
    UserRound,
    BriefcaseBusiness,
    MapPin,
    Clock,
    Video,
    Building2,
    Search
} from "lucide-react";

import AdminLayout from "../components/AdminLayout";
import api from "../services/api";


function AdminInterviews() {

    const [interviews, setInterviews] = useState([]);

    const [loading, setLoading] = useState(true);

    const [search, setSearch] = useState("");


    // ============================
    // Fetch Interviews
    // ============================

    useEffect(() => {

        const fetchInterviews = async () => {

            try {

                const token =
                    localStorage.getItem("token");

                const response = await api.get(
                    "/api/admin/interviews",
                    {
                        headers: {
                            Authorization: `Bearer ${token}`,
                        },
                    }
                );

                setInterviews(response.data);

            } catch (error) {

                console.log(
                    "Interview Error:",
                    error
                );

            } finally {

                setLoading(false);

            }

        };

        fetchInterviews();

    }, []);


    // ============================
    // Search
    // ============================

    const filteredInterviews =
        interviews.filter((interview) => {

            const candidate =
                interview.application?.candidate?.name
                    ?.toLowerCase() || "";

            const email =
                interview.application?.candidate?.email
                    ?.toLowerCase() || "";

            const job =
                interview.application?.job?.title
                    ?.toLowerCase() || "";

            const company =
                interview.application?.job?.company
                    ?.toLowerCase() || "";

            const searchText =
                search.toLowerCase();

            return (
                candidate.includes(searchText) ||
                email.includes(searchText) ||
                job.includes(searchText) ||
                company.includes(searchText)
            );

        });


    // ============================
    // Status Style
    // ============================

    const getStatusStyle = (status) => {

        if (status === "SCHEDULED") {

            return "bg-blue-50 text-blue-600";

        }

        if (status === "COMPLETED") {

            return "bg-green-50 text-green-600";

        }

        if (status === "CANCELLED") {

            return "bg-red-50 text-red-600";

        }

        return "bg-slate-100 text-slate-600";

    };


    return (

        <AdminLayout>

            {/* ============================
                Heading
            ============================ */}

            <div className="mb-8">

                <div className="flex items-center gap-3">

                    <div className="w-14 h-14 rounded-2xl bg-blue-50 flex items-center justify-center">

                        <CalendarDays
                            size={30}
                            className="text-blue-600"
                        />

                    </div>

                    <div>

                        <h1 className="text-4xl font-bold text-slate-800">

                            Interviews

                        </h1>

                        <p className="text-slate-500 mt-1">

                            Monitor all interviews scheduled on TalentSync.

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
                        onChange={(e) =>
                            setSearch(e.target.value)
                        }
                        placeholder="Search candidate, job or company..."
                        className="w-full h-12 rounded-xl border border-slate-300 pl-12 pr-4 outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
                    />

                </div>

            </div>


            {/* ============================
                Main Card
            ============================ */}

            <div className="bg-white rounded-2xl border border-slate-200 shadow-sm overflow-hidden">

                {/* Header */}

                <div className="px-6 py-5 border-b border-slate-200">

                    <h2 className="text-xl font-bold text-slate-800">

                        All Interviews

                    </h2>

                    <p className="text-sm text-slate-500 mt-1">

                        {filteredInterviews.length} interview
                        {filteredInterviews.length !== 1
                            ? "s"
                            : ""}

                    </p>

                </div>


                {/* Loading */}

                {loading && (

                    <div className="p-10 text-center text-slate-500">

                        Loading interviews...

                    </div>

                )}


                {/* Empty */}

                {!loading &&
                    filteredInterviews.length === 0 && (

                        <div className="p-12 text-center">

                            <div className="w-16 h-16 mx-auto rounded-2xl bg-slate-100 flex items-center justify-center">

                                <CalendarDays
                                    size={30}
                                    className="text-slate-400"
                                />

                            </div>

                            <h3 className="text-xl font-semibold text-slate-700 mt-4">

                                No Interviews Found

                            </h3>

                            <p className="text-slate-500 mt-2">

                                There are currently no interviews scheduled.

                            </p>

                        </div>

                    )}


                {/* ============================
                    Interview List
                ============================ */}

                {!loading &&
                    filteredInterviews.length > 0 && (

                        <div className="divide-y divide-slate-200">

                            {filteredInterviews.map(
                                (interview) => (

                                    <div
                                        key={interview.id}
                                        className="p-6 hover:bg-slate-50 transition"
                                    >

                                        <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">


                                            {/* ====================
                                                Candidate
                                            ==================== */}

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

                                                            {interview.application?.candidate?.name ||
                                                                "Unknown Candidate"}

                                                        </p>

                                                        <p className="text-sm text-slate-500">

                                                            {interview.application?.candidate?.email ||
                                                                "No email"}

                                                        </p>

                                                    </div>

                                                </div>

                                            </div>


                                            {/* ====================
                                                Job
                                            ==================== */}

                                            <div>

                                                <div className="flex items-center gap-2">

                                                    <BriefcaseBusiness
                                                        size={18}
                                                        className="text-blue-600"
                                                    />

                                                    <p className="font-semibold text-slate-800">

                                                        {interview.application?.job?.title ||
                                                            "Unknown Job"}

                                                    </p>

                                                </div>

                                                <div className="flex items-center gap-2 mt-2 text-sm text-slate-500">

                                                    <Building2
                                                        size={16}
                                                    />

                                                    {interview.application?.job?.company ||
                                                        "Unknown Company"}

                                                </div>

                                            </div>


                                            {/* ====================
                                                Date & Time
                                            ==================== */}

                                            <div className="space-y-2">

                                                <div className="flex items-center gap-2 text-sm text-slate-600">

                                                    <CalendarDays
                                                        size={17}
                                                        className="text-blue-500"
                                                    />

                                                    {interview.interviewDate ||
                                                        "Date not set"}

                                                </div>

                                                <div className="flex items-center gap-2 text-sm text-slate-600">

                                                    <Clock
                                                        size={17}
                                                        className="text-blue-500"
                                                    />

                                                    {interview.interviewTime ||
                                                        "Time not set"}

                                                </div>

                                                <div className="flex items-center gap-2 text-sm text-slate-500">

                                                    {interview.mode ===
                                                    "ONLINE" ? (

                                                        <Video
                                                            size={17}
                                                        />

                                                    ) : (

                                                        <MapPin
                                                            size={17}
                                                        />

                                                    )}

                                                    {interview.mode ||
                                                        "Not specified"}

                                                </div>

                                            </div>


                                            {/* ====================
                                                Status
                                            ==================== */}

                                            <div className="flex lg:justify-end items-start">

                                                <span
                                                    className={`px-4 py-2 rounded-full text-sm font-semibold ${getStatusStyle(
                                                        interview.status
                                                    )}`}
                                                >

                                                    {interview.status ||
                                                        "UNKNOWN"}

                                                </span>

                                            </div>


                                        </div>


                                        {/* ====================
                                            Message
                                        ==================== */}

                                        {interview.message && (

                                            <div className="mt-5 ml-14 bg-slate-50 rounded-xl p-4">

                                                <p className="text-sm text-slate-500">

                                                    Recruiter Message

                                                </p>

                                                <p className="text-sm text-slate-700 mt-1">

                                                    {interview.message}

                                                </p>

                                            </div>

                                        )}


                                        {/* ====================
                                            Meeting Link
                                        ==================== */}

                                        {interview.meetingLink && (

                                            <div className="mt-4 ml-14">

                                                <a
                                                    href={interview.meetingLink}
                                                    target="_blank"
                                                    rel="noopener noreferrer"
                                                    className="inline-flex items-center gap-2 text-blue-600 font-semibold hover:underline"
                                                >

                                                    <Video
                                                        size={17}
                                                    />

                                                    View Meeting Link

                                                </a>

                                            </div>

                                        )}

                                    </div>

                                )
                            )}

                        </div>

                    )}

            </div>

        </AdminLayout>

    );

}

export default AdminInterviews;