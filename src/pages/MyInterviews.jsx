import { useEffect, useState } from "react";
import Sidebar from "../components/Sidebar";
import Navbar from "../components/Navbar";
import api from "../services/api";

function MyInterviews() {

    const [interviews, setInterviews] = useState([]);
    const [loading, setLoading] = useState(true);
    const [currentTime, setCurrentTime] = useState(new Date());


    // ============================
    // Fetch Candidate Interviews
    // ============================

    const fetchInterviews = async () => {

        try {

            const token =
                localStorage.getItem("token");

            const response = await api.get(
                "/api/interviews/candidate",
                {
                    headers: {
                        Authorization:
                            `Bearer ${token}`,
                    },
                }
            );

            setInterviews(response.data);

        } catch (error) {

            console.log(error);

        } finally {

            setLoading(false);

        }

    };


    useEffect(() => {

        fetchInterviews();

    }, []);


    // ============================
    // Update Current Time
    // ============================

    useEffect(() => {

        const timer = setInterval(() => {

            setCurrentTime(new Date());

        }, 30000);

        return () => clearInterval(timer);

    }, []);


    // ============================
    // Interview Date + Time
    // ============================

    const getInterviewDateTime = (interview) => {

        return new Date(
            `${interview.interviewDate}T${interview.interviewTime}`
        );

    };


    // ============================
    // Is Interview Expired?
    // ============================

    const isExpired = (interview) => {

        if (interview.status === "COMPLETED") {
            return false;
        }

        const interviewTime =
            getInterviewDateTime(interview);

        return currentTime > interviewTime;

    };


    // ============================
    // Can Start Interview?
    // ============================

    const canStartInterview = (interview) => {

        if (
            interview.mode === "OFFLINE" ||
            interview.status === "COMPLETED" ||
            interview.status === "IN_PROGRESS" ||
            isExpired(interview)
        ) {

            return false;

        }


        const interviewTime =
            getInterviewDateTime(interview);


        const openingTime =
            new Date(
                interviewTime.getTime()
                - 15 * 60 * 1000
            );


        return (
            currentTime >= openingTime &&
            currentTime <= interviewTime
        );

    };


    // ============================
    // Open Interview Preparation
    // ============================

    const startInterview = (interview) => {

        if (!canStartInterview(interview)) {
            return;
        }


        if (!interview.meetingLink) {

            alert(
                "Meeting link is not available."
            );

            return;

        }


        // Go to interview preparation page

        window.location.href =
            `/interview-preparation/${interview.id}`;

    };


    // ============================
    // Upcoming Interviews
    // ============================

    const upcomingInterviews =
        interviews
            .filter(
                (interview) =>
                    interview.status !== "COMPLETED" &&
                    interview.status !== "IN_PROGRESS" &&
                    !isExpired(interview)
            )
            .sort(
                (a, b) =>
                    getInterviewDateTime(a)
                    - getInterviewDateTime(b)
            );


    // ============================
    // Completed Interviews
    // ============================

    const completedInterviews =
        interviews
            .filter(
                (interview) =>
                    interview.status === "COMPLETED"
            )
            .sort(
                (a, b) =>
                    getInterviewDateTime(b)
                    - getInterviewDateTime(a)
            );


    // ============================
    // Expired Interviews
    // ============================

    const expiredInterviews =
        interviews
            .filter(
                (interview) =>
                    interview.status !== "COMPLETED" &&
                    interview.status !== "IN_PROGRESS" &&
                    isExpired(interview)
            )
            .sort(
                (a, b) =>
                    getInterviewDateTime(b)
                    - getInterviewDateTime(a)
            );


    // ============================
    // Interview Card
    // ============================

    const InterviewCard = ({ interview }) => {

        const expired =
            isExpired(interview);

        const canStart =
            canStartInterview(interview);


        const interviewTime =
            getInterviewDateTime(interview);


        const openingTime =
            new Date(
                interviewTime.getTime()
                - 15 * 60 * 1000
            );


        return (

            <div className="bg-white rounded-3xl shadow-sm border border-slate-200 p-7">


                {/* ============================
                    Header
                ============================ */}

                <div className="flex justify-between items-start gap-5">

                    <div>

                        <h2 className="text-2xl font-bold text-slate-800">
                            👤 {interview.application?.candidate?.name}
                        </h2>

                        <p className="text-slate-500 mt-2">
                            💼 {interview.application?.job?.title}
                        </p>

                        <p className="text-slate-500 mt-1">
                            🏢 {interview.application?.job?.company}
                        </p>

                    </div>


                    {/* ============================
                        Status
                    ============================ */}

                    {expired ? (

                        <span className="bg-red-100 text-red-600 px-4 py-2 rounded-full font-semibold">
                            ⛔ EXPIRED
                        </span>

                    ) : interview.status === "COMPLETED" ? (

                        <span className="bg-slate-100 text-slate-600 px-4 py-2 rounded-full font-semibold">
                            ✅ COMPLETED
                        </span>

                    ) : interview.status === "IN_PROGRESS" ? (

                        <span className="bg-blue-100 text-blue-700 px-4 py-2 rounded-full font-semibold">
                            🔵 INTERVIEW ATTEMPTED
                        </span>

                    ) : (

                        <span className="bg-green-100 text-green-700 px-4 py-2 rounded-full font-semibold">
                            🟢 UPCOMING
                        </span>

                    )}

                </div>


                {/* ============================
                    Details
                ============================ */}

                <div className="grid grid-cols-1 md:grid-cols-2 gap-5 mt-7">


                    {/* Date */}

                    <div className="bg-slate-50 rounded-2xl p-5">

                        <p className="text-sm text-slate-500">
                            📅 Interview Date
                        </p>

                        <p className="text-xl font-bold text-slate-800 mt-1">
                            {interview.interviewDate}
                        </p>

                    </div>


                    {/* Time */}

                    <div className="bg-slate-50 rounded-2xl p-5">

                        <p className="text-sm text-slate-500">
                            🕐 Interview Time
                        </p>

                        <p className="text-xl font-bold text-slate-800 mt-1">
                            {interview.interviewTime}
                        </p>

                    </div>


                    {/* Mode */}

                    <div className="bg-slate-50 rounded-2xl p-5">

                        <p className="text-sm text-slate-500">
                            💻 Interview Mode
                        </p>

                        <p className="text-xl font-bold text-slate-800 mt-1">
                            {interview.mode}
                        </p>

                    </div>


                    {/* Message */}

                    {interview.message && (

                        <div className="bg-blue-50 rounded-2xl p-5">

                            <p className="text-sm text-blue-600 font-semibold">
                                📝 Message
                            </p>

                            <p className="text-slate-700 mt-1">
                                {interview.message}
                            </p>

                        </div>

                    )}

                </div>


                {/* ============================
                    Meeting Link
                ============================ */}

                {interview.mode === "ONLINE" &&
                    !expired &&
                    interview.status !== "COMPLETED" && (

                    <div className="mt-6 bg-blue-50 border border-blue-100 rounded-2xl p-5">

                        <p className="text-sm text-blue-600 font-semibold">
                            🔗 Meeting Link
                        </p>

                        <p className="text-slate-700 mt-1 break-all">
                            {interview.meetingLink}
                        </p>

                    </div>

                )}


                {/* ============================
                    Expired Message
                ============================ */}

                {expired && (

                    <div className="mt-6 bg-red-50 border border-red-200 rounded-2xl p-6">

                        <p className="text-red-700 font-bold text-lg">
                            ⛔ Interview Expired
                        </p>

                        <p className="text-red-600 mt-2">
                            Sorry, you can't open this meeting
                            because the scheduled interview
                            date/time has passed.
                        </p>

                    </div>

                )}


                {/* ============================
                    Action
                ============================ */}

                <div className="mt-7 flex justify-end">


                    {/* Expired */}

                    {expired ? (

                        <span className="bg-red-100 text-red-600 px-6 py-3 rounded-xl font-semibold">

                            ⛔ Meeting Expired

                        </span>

                    ) : interview.status === "COMPLETED" ? (

                        <span className="bg-green-100 text-green-700 px-6 py-3 rounded-xl font-semibold">

                            ✅ Interview Completed Successfully

                        </span>

                    ) : interview.status === "IN_PROGRESS" ? (

                        <span className="bg-blue-100 text-blue-700 px-6 py-3 rounded-xl font-semibold">

                            🔵 Interview Already Attempted

                        </span>

                    ) : interview.mode === "OFFLINE" ? (

                        <span className="bg-slate-100 text-slate-600 px-6 py-3 rounded-xl font-semibold">

                            📍 Offline Interview

                        </span>

                    ) : !canStart ? (

                        <div className="text-right">

                            <button
                                disabled
                                className="bg-slate-200 text-slate-500 px-6 py-3 rounded-xl font-semibold cursor-not-allowed"
                            >
                                🔒 Meeting link opens 15 min before interview
                            </button>

                            <p className="text-xs text-slate-400 mt-2">

                                Opens at{" "}
                                {openingTime.toLocaleTimeString(
                                    [],
                                    {
                                        hour: "2-digit",
                                        minute: "2-digit",
                                    }
                                )}

                            </p>

                        </div>

                    ) : (

                        <button
                            onClick={() =>
                                startInterview(interview)
                            }
                            className="bg-green-600 hover:bg-green-700 text-white px-7 py-3 rounded-xl font-bold transition"
                        >
                            ▶ Start Interview
                        </button>

                    )}

                </div>

            </div>

        );

    };


    // ============================
    // Loading
    // ============================

    if (loading) {

        return (

            <div className="flex min-h-screen bg-slate-100">

                <Sidebar />

                <div className="flex-1">

                    <Navbar />

                    <div className="p-10 text-center">

                        <p className="text-slate-500 text-lg">
                            Loading interviews...
                        </p>

                    </div>

                </div>

            </div>

        );

    }


    return (

        <div className="flex min-h-screen bg-slate-100">

            <Sidebar />


            <div className="flex-1 min-w-0">

                <Navbar />


                <main className="p-10">


                    {/* ============================
                        Heading
                    ============================ */}

                    <div className="mb-8">

                        <h1 className="text-4xl font-bold text-slate-800">
                            📅 My Interviews
                        </h1>

                        <p className="text-slate-500 mt-2">
                            View and manage your scheduled interviews.
                        </p>

                    </div>


                    {/* ============================
                        No Interviews
                    ============================ */}

                    {interviews.length === 0 ? (

                        <div className="bg-white rounded-3xl border border-slate-200 p-10 text-center">

                            <div className="text-5xl mb-4">
                                📅
                            </div>

                            <h2 className="text-2xl font-bold text-slate-800">
                                No Interviews
                            </h2>

                            <p className="text-slate-500 mt-2">
                                You don't have any scheduled interviews yet.
                            </p>

                        </div>

                    ) : (

                        <>

                            {/* ============================
                                Upcoming
                            ============================ */}

                            {upcomingInterviews.length > 0 && (

                                <section>

                                    <h2 className="text-2xl font-bold text-slate-800 mb-5">
                                        🟢 Upcoming Interviews
                                    </h2>

                                    <div className="space-y-6">

                                        {upcomingInterviews.map(
                                            (interview) => (

                                                <InterviewCard
                                                    key={interview.id}
                                                    interview={interview}
                                                />

                                            )
                                        )}

                                    </div>

                                </section>

                            )}


                            {/* ============================
                                Expired
                            ============================ */}

                            {expiredInterviews.length > 0 && (

                                <section className="mt-12">

                                    <h2 className="text-2xl font-bold text-red-600 mb-5">
                                        ⛔ Expired Interviews
                                    </h2>

                                    <div className="space-y-6">

                                        {expiredInterviews.map(
                                            (interview) => (

                                                <InterviewCard
                                                    key={interview.id}
                                                    interview={interview}
                                                />

                                            )
                                        )}

                                    </div>

                                </section>

                            )}


                            {/* ============================
                                Completed
                            ============================ */}

                            {completedInterviews.length > 0 && (

                                <section className="mt-12">

                                    <h2 className="text-2xl font-bold text-slate-800 mb-5">
                                        ✅ Completed Interviews
                                    </h2>

                                    <div className="space-y-6">

                                        {completedInterviews.map(
                                            (interview) => (

                                                <InterviewCard
                                                    key={interview.id}
                                                    interview={interview}
                                                />

                                            )
                                        )}

                                    </div>

                                </section>

                            )}

                        </>

                    )}

                </main>

            </div>

        </div>

    );

}

export default MyInterviews;