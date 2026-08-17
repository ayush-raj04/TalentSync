import { useEffect, useState } from "react";
import RecruiterLayout from "../components/RecruiterLayout";
import api from "../services/api";

function ScheduledInterviews() {

    const [interviews, setInterviews] = useState([]);
    const [loading, setLoading] = useState(true);
    const [showOfferModal, setShowOfferModal] = useState(false);
const [selectedApplicationId, setSelectedApplicationId] = useState(null);

const [offerPosition, setOfferPosition] = useState("");
const [offerSalary, setOfferSalary] = useState("");
const [offerMessage, setOfferMessage] = useState("");


    // ============================
    // Fetch Interviews
    // ============================

    const fetchInterviews = async () => {

        try {

            const token = localStorage.getItem("token");

            const response = await api.get(
                "/api/interviews/recruiter",
                {
                    headers: {
                        Authorization: `Bearer ${token}`,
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


    // ============================
    // Load + Refresh Every Minute
    // ============================

    useEffect(() => {

        fetchInterviews();

        const interval = setInterval(() => {

            fetchInterviews();

        }, 60000);

        return () => clearInterval(interval);

    }, []);


    // ============================
    // Get Interview Date & Time
    // ============================

    const getInterviewDateTime = (interview) => {

        return new Date(
            `${interview.interviewDate}T${interview.interviewTime}`
        );

    };


    // ============================
    // Check if Interview Can Start
    // ============================

    const canStartInterview = (interview) => {

        const interviewDateTime =
            getInterviewDateTime(interview);

        const now = new Date();

        const fifteenMinutesBefore =
            new Date(
                interviewDateTime.getTime() -
                15 * 60 * 1000
            );

        return now >= fifteenMinutesBefore;

    };


    // ============================
    // Start Interview
    // ============================

    const startInterview = (interview) => {

        const interviewDateTime =
            getInterviewDateTime(interview);

        const now = new Date();

        const fifteenMinutesBefore =
            new Date(
                interviewDateTime.getTime() -
                15 * 60 * 1000
            );


        // Too early

        if (now < fifteenMinutesBefore) {

            alert(
                "🔒 Interview link will open 15 minutes before the scheduled time."
            );

            return;

        }


        // Offline Interview

        if (interview.mode === "OFFLINE") {

            alert(
                "📍 This is an offline interview."
            );

            return;

        }


        // Online Interview

        if (interview.meetingLink) {

            window.open(
                interview.meetingLink,
                "_blank"
            );

        } else {

            alert(
                "❌ Meeting link is not available."
            );

        }

    };


    // ============================
    // Complete Interview
    // ============================

    const completeInterview = async (interviewId) => {

        const confirmComplete =
            window.confirm(
                "Have you completed this interview?"
            );

        if (!confirmComplete) {
            return;
        }


        try {

            const token =
                localStorage.getItem("token");


            await api.put(
                `/api/interviews/${interviewId}/complete`,
                {},
                {
                    headers: {
                        Authorization:
                            `Bearer ${token}`,
                    },
                }
            );


            alert(
                "✅ Interview marked as completed."
            );


            fetchInterviews();

        } catch (error) {

            console.log(error);

            alert(
                error.response?.data ||
                "❌ Failed to complete interview."
            );

        }

    };
    // ============================
// Select Candidate
// ============================

const sendOfferLetter = async () => {

    if (!offerPosition.trim()) {
        alert("Please enter the position.");
        return;
    }

    if (!offerSalary.trim()) {
        alert("Please enter the salary.");
        return;
    }

    try {

        const token =
            localStorage.getItem("token");

        await api.post(
            `/api/offers/send/${selectedApplicationId}`,
            null,
            {
                params: {
                    position: offerPosition,
                    salary: offerSalary,
                    message: offerMessage,
                },
                headers: {
                    Authorization:
                        `Bearer ${token}`,
                },
            }
        );

        alert(
            "🎉 Offer Letter sent successfully!"
        );

        setShowOfferModal(false);

        setOfferPosition("");
        setOfferSalary("");
        setOfferMessage("");
        setSelectedApplicationId(null);

        fetchInterviews();

    } catch (error) {

        console.log(error);

        alert(
            error.response?.data ||
            "❌ Failed to send offer letter."
        );

    }

};
// ============================
// Reject Candidate
// ============================

const rejectApplication = async (applicationId) => {

    const confirmReject =
        window.confirm(
            "Are you sure you want to reject this candidate?"
        );

    if (!confirmReject) {
        return;
    }

    try {

        const token =
            localStorage.getItem("token");

        await api.put(
            `/api/applications/${applicationId}/reject`,
            {},
            {
                headers: {
                    Authorization:
                        `Bearer ${token}`,
                },
            }
        );

        alert(
            "❌ Candidate rejected successfully."
        );

        fetchInterviews();

    } catch (error) {

        console.log(error);

        alert(
            error.response?.data ||
            "❌ Failed to reject candidate."
        );

    }

};


    // ============================
    // Upcoming Interviews
    // ============================

    const upcomingInterviews =
        interviews
            .filter(
                (interview) =>
                    interview.status !== "COMPLETED"
            )
            .sort(
                (a, b) =>
                    getInterviewDateTime(a) -
                    getInterviewDateTime(b)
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
                    getInterviewDateTime(b) -
                    getInterviewDateTime(a)
            );


    return (

        <RecruiterLayout>

            {/* ============================
                Page Heading
            ============================ */}

            <div className="mb-8">

                <h1 className="text-4xl font-bold text-slate-800">
                    📅 Scheduled Interviews
                </h1>

                <p className="text-slate-500 mt-2">
                    Manage your upcoming and completed interviews.
                </p>

            </div>


            {/* ============================
                Loading
            ============================ */}

            {loading && (

                <div className="bg-white rounded-2xl shadow-sm border border-slate-200 p-8 text-center">

                    <p className="text-slate-500">
                        Loading interviews...
                    </p>

                </div>

            )}


            {!loading && (

                <>

                    {/* ============================
                        Upcoming Interviews
                    ============================ */}

                    <div className="mb-12">

                        <div className="flex items-center gap-3 mb-5">

                            <h2 className="text-2xl font-bold text-slate-800">
                                🟢 Upcoming Interviews
                            </h2>

                            <span className="bg-blue-100 text-blue-700 px-3 py-1 rounded-full text-sm font-semibold">
                                {upcomingInterviews.length}
                            </span>

                        </div>


                        {upcomingInterviews.length === 0 ? (

                            <div className="bg-white rounded-2xl shadow-sm border border-slate-200 p-8 text-center">

                                <p className="text-slate-500">
                                    No upcoming interviews.
                                </p>

                            </div>

                        ) : (

                            <div className="space-y-6">

                                {upcomingInterviews.map(
                                    (interview) => {

                                        const interviewDateTime =
                                            getInterviewDateTime(
                                                interview
                                            );

                                        const now =
                                            new Date();

                                        const canStart =
                                            canStartInterview(
                                                interview
                                            );

                                        const interviewFinished =
                                            now >= interviewDateTime;


                                        return (

                                            <div
                                                key={interview.id}
                                                className="bg-white rounded-2xl shadow-sm border border-slate-200 p-7"
                                            >

                                                {/* ============================
                                                    Candidate Information
                                                ============================ */}

                                                <div className="flex justify-between items-start gap-6">

                                                    <div>

                                                        <h2 className="text-2xl font-bold text-slate-800">
                                                            👤{" "}
                                                            {interview.application?.candidate?.name}
                                                        </h2>

                                                        <p className="text-slate-500 mt-2">
                                                            📧{" "}
                                                            {interview.application?.candidate?.email}
                                                        </p>

                                                        <p className="text-slate-600 mt-3 font-semibold">
                                                            💼{" "}
                                                            {interview.application?.job?.title}
                                                        </p>

                                                        <p className="text-slate-500 mt-1">
                                                            🏢{" "}
                                                            {interview.application?.job?.company}
                                                        </p>

                                                    </div>


                                                    <span className="bg-green-100 text-green-700 px-4 py-2 rounded-full font-semibold">

                                                        🟢 SCHEDULED

                                                    </span>

                                                </div>


                                                {/* ============================
                                                    Interview Details
                                                ============================ */}

                                                <div className="mt-6 grid grid-cols-1 md:grid-cols-2 gap-4">


                                                    {/* Date */}

                                                    <div className="bg-slate-50 rounded-xl p-4">

                                                        <p className="text-sm text-slate-500">
                                                            📅 Interview Date
                                                        </p>

                                                        <p className="text-lg font-semibold text-slate-800 mt-1">
                                                            {interview.interviewDate}
                                                        </p>

                                                    </div>


                                                    {/* Time */}

                                                    <div className="bg-slate-50 rounded-xl p-4">

                                                        <p className="text-sm text-slate-500">
                                                            🕐 Interview Time
                                                        </p>

                                                        <p className="text-lg font-semibold text-slate-800 mt-1">
                                                            {interview.interviewTime}
                                                        </p>

                                                    </div>


                                                    {/* Mode */}

                                                    <div className="bg-slate-50 rounded-xl p-4">

                                                        <p className="text-sm text-slate-500">
                                                            💻 Interview Mode
                                                        </p>

                                                        <p className="text-lg font-semibold text-slate-800 mt-1">
                                                            {interview.mode}
                                                        </p>

                                                    </div>


                                                    {/* Meeting Link */}

                                                    {interview.mode === "ONLINE" && (

                                                        <div className="bg-slate-50 rounded-xl p-4">

                                                            <p className="text-sm text-slate-500">
                                                                🔗 Meeting Link
                                                            </p>

                                                            <p className="text-blue-600 font-semibold mt-1 truncate">
                                                                {interview.meetingLink}
                                                            </p>

                                                        </div>

                                                    )}

                                                </div>


                                                {/* ============================
                                                    Message
                                                ============================ */}

                                                {interview.message && (

                                                    <div className="mt-5 bg-blue-50 border border-blue-100 rounded-xl p-4">

                                                        <p className="text-sm text-blue-600 font-semibold">
                                                            📝 Message
                                                        </p>

                                                        <p className="text-slate-700 mt-1">
                                                            {interview.message}
                                                        </p>

                                                    </div>

                                                )}


                                                {/* ============================
                                                    Actions
                                                ============================ */}

                                                <div className="mt-6 flex justify-end">

                                                    {/* Offline */}

                                                    {interview.mode === "OFFLINE" ? (

                                                        <button
                                                            disabled
                                                            className="bg-slate-200 text-slate-600 px-6 py-3 rounded-xl font-semibold"
                                                        >
                                                            📍 Offline Interview
                                                        </button>

                                                    ) : !canStart ? (

                                                        /* Before 15 Minutes */

                                                        <button
                                                            disabled
                                                            className="bg-slate-200 text-slate-500 px-6 py-3 rounded-xl font-semibold cursor-not-allowed"
                                                        >
                                                            🔒 Link opens 15 min before interview
                                                        </button>

                                                    ) : (

                                                        /* Interview Available */

                                                        <div className="flex gap-3">


                                                            {/* Start Interview */}

                                                            <button
                                                                onClick={() =>
                                                                    startInterview(
                                                                        interview
                                                                    )
                                                                }
                                                                className="bg-green-600 hover:bg-green-700 text-white px-6 py-3 rounded-xl font-semibold transition"
                                                            >
                                                                ▶ Start Interview
                                                            </button>


                                                            {/* Mark Completed */}

                                                            {interviewFinished && (

                                                                <button
                                                                    onClick={() =>
                                                                        completeInterview(
                                                                            interview.id
                                                                        )
                                                                    }
                                                                    className="bg-blue-600 hover:bg-blue-700 text-white px-6 py-3 rounded-xl font-semibold transition"
                                                                >
                                                                    ✅ Mark Completed
                                                                </button>

                                                            )}

                                                        </div>

                                                    )}

                                                </div>

                                            </div>

                                        );

                                    }
                                )}

                            </div>

                        )}

                    </div>


                    {/* ============================
                        Completed Interviews
                    ============================ */}

                    <div>

                        <div className="flex items-center gap-3 mb-5">

                            <h2 className="text-2xl font-bold text-slate-800">
                                ⚪ Completed Interviews
                            </h2>

                            <span className="bg-slate-200 text-slate-700 px-3 py-1 rounded-full text-sm font-semibold">
                                {completedInterviews.length}
                            </span>

                        </div>


                        {completedInterviews.length === 0 ? (

                            <div className="bg-white rounded-2xl shadow-sm border border-slate-200 p-8 text-center">

                                <p className="text-slate-500">
                                    No completed interviews yet.
                                </p>

                            </div>

                        ) : (

                            <div className="space-y-5">

                                {completedInterviews.map(
                                    (interview) => (

                                        <div
                                            key={interview.id}
                                            className="bg-white rounded-2xl shadow-sm border border-slate-200 p-6"
                                        >

                                            <div className="flex justify-between items-center gap-6">

                                                {/* Candidate */}

                                                <div>

                                                    <h3 className="text-xl font-bold text-slate-800">
                                                        👤{" "}
                                                        {interview.application?.candidate?.name}
                                                    </h3>

                                                    <p className="text-slate-500 mt-1">
                                                        📧{" "}
                                                        {interview.application?.candidate?.email}
                                                    </p>

                                                    <p className="text-slate-500 mt-1">
                                                        💼{" "}
                                                        {interview.application?.job?.title}
                                                    </p>

                                                    <p className="text-slate-500 mt-1">
                                                        📅{" "}
                                                        {interview.interviewDate}
                                                        {" "}at{" "}
                                                        {interview.interviewTime}
                                                    </p>

                                                </div>


                                            {/* Completed */}

<div className="flex flex-col items-end gap-3">

    <span className="bg-slate-100 text-slate-600 px-4 py-2 rounded-full font-semibold">
        ✅ INTERVIEW COMPLETED
    </span>

    {interview.application?.status === "SELECTED" ? (

        <div className="bg-green-100 text-green-700 px-5 py-3 rounded-xl font-semibold">
            🟢 Offer Letter was sent successfully.
        </div>

    ) : interview.application?.status === "REJECTED" ? (

        <div className="bg-red-100 text-red-700 px-5 py-3 rounded-xl font-semibold">
            🔴 Candidate Rejected
        </div>

    ) : (

        <div className="flex gap-2">

            <button
                onClick={() =>
                    rejectApplication(
                        interview.application.id
                    )
                }
                className="bg-red-600 hover:bg-red-700 text-white px-4 py-2 rounded-xl font-semibold transition"
            >
                ❌ Reject
            </button>

            <button
                onClick={() => {

                    setSelectedApplicationId(
                        interview.application.id
                    );

                    setShowOfferModal(true);

                }}
                className="bg-green-600 hover:bg-green-700 text-white px-4 py-2 rounded-xl font-semibold transition"
            >
                📄 Offer Letter
            </button>

        </div>

    )}

</div>

                                            </div>

                                        </div>

                                    )
                                )}

                            </div>

                        )}

                    </div>

                </>

            )}
                    {/* ============================
            Offer Letter Modal
        ============================ */}

        {showOfferModal && (

            <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 px-4">

                <div className="bg-white w-full max-w-lg rounded-3xl shadow-2xl p-7">

                    {/* Header */}

                    <div className="flex justify-between items-center mb-6">

                        <h2 className="text-2xl font-bold text-slate-800">
                            📄 Send Offer Letter
                        </h2>

                        <button
                            onClick={() => {
                                setShowOfferModal(false);
                                setSelectedApplicationId(null);
                            }}
                            className="text-slate-400 hover:text-red-500 text-2xl"
                        >
                            ✕
                        </button>

                    </div>


                    {/* Position */}

                    <div className="mb-4">

                        <label className="block text-sm font-semibold text-slate-700 mb-2">
                            Position
                        </label>

                        <input
                            type="text"
                            value={offerPosition}
                            onChange={(e) =>
                                setOfferPosition(e.target.value)
                            }
                            placeholder="e.g. Associate Engineer"
                            className="w-full border border-slate-300 rounded-xl px-4 py-3 outline-none focus:ring-2 focus:ring-blue-500"
                        />

                    </div>


                    {/* Salary */}

                    <div className="mb-4">

                        <label className="block text-sm font-semibold text-slate-700 mb-2">
                            Offered Salary
                        </label>

                        <input
                            type="text"
                            value={offerSalary}
                            onChange={(e) =>
                                setOfferSalary(e.target.value)
                            }
                            placeholder="e.g. 8 LPA"
                            className="w-full border border-slate-300 rounded-xl px-4 py-3 outline-none focus:ring-2 focus:ring-blue-500"
                        />

                    </div>


                    {/* Message */}

                    <div className="mb-6">

                        <label className="block text-sm font-semibold text-slate-700 mb-2">
                            Message
                        </label>

                        <textarea
                            value={offerMessage}
                            onChange={(e) =>
                                setOfferMessage(e.target.value)
                            }
                            placeholder="Congratulations! We are pleased to offer you this position."
                            rows="4"
                            className="w-full border border-slate-300 rounded-xl px-4 py-3 outline-none focus:ring-2 focus:ring-blue-500 resize-none"
                        />

                    </div>


                    {/* Buttons */}

                    <div className="flex justify-end gap-3">

                        <button
                            onClick={() => {
                                setShowOfferModal(false);
                                setSelectedApplicationId(null);
                            }}
                            className="px-5 py-3 rounded-xl bg-slate-200 hover:bg-slate-300 text-slate-700 font-semibold"
                        >
                            Cancel
                        </button>


                        <button
                            onClick={sendOfferLetter}
                            className="px-6 py-3 rounded-xl bg-green-600 hover:bg-green-700 text-white font-bold"
                        >
                            📄 Send Offer Letter
                        </button>

                    </div>

                </div>

            </div>

        )}

        </RecruiterLayout>

    );

}

export default ScheduledInterviews;