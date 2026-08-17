import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import RecruiterLayout from "../components/RecruiterLayout";
import api from "../services/api";

function Applicants() {

    const { jobId } = useParams();

    const [applications, setApplications] = useState([]);
    const [loadingResume, setLoadingResume] = useState(false);

    // Interview form
    const [showInterviewForm, setShowInterviewForm] = useState(false);
    const [selectedApplication, setSelectedApplication] = useState(null);

    const [interviewDate, setInterviewDate] = useState("");
    const [interviewTime, setInterviewTime] = useState("");
    const [mode, setMode] = useState("ONLINE");
    const [meetingLink, setMeetingLink] = useState("");
    const [message, setMessage] = useState("");

    const fetchApplicants = async () => {

        try {

            const token = localStorage.getItem("token");

            const response = await api.get(
                `/api/applications/job/${jobId}`,
                {
                    headers: {
                        Authorization: `Bearer ${token}`,
                    },
                }
            );

            setApplications(response.data);

        } catch (error) {

            console.log(error);

        }

    };


    useEffect(() => {

        fetchApplicants();

    }, [jobId]);


    // ============================
    // View Candidate Resume
    // ============================

    const viewResume = async (applicationId) => {

        try {

            setLoadingResume(true);

            const token = localStorage.getItem("token");

            const response = await api.get(
                `/api/applications/${applicationId}/resume`,
                {
                    headers: {
                        Authorization: `Bearer ${token}`,
                    },
                    responseType: "blob",
                }
            );

            const pdfBlob = new Blob(
                [response.data],
                { type: "application/pdf" }
            );

            const fileURL =
                URL.createObjectURL(pdfBlob);

            window.open(fileURL, "_blank");

        } catch (error) {

            console.log(error);

            alert("❌ Resume not available.");

        } finally {

            setLoadingResume(false);

        }

    };


    // ============================
    // Update Status
    // ============================

    const updateStatus = async (
        applicationId,
        status
    ) => {

        try {

            const token = localStorage.getItem("token");

            await api.put(
                `/api/applications/${applicationId}/status`,
                {
                    status: status,
                },
                {
                    headers: {
                        Authorization: `Bearer ${token}`,
                    },
                }
            );

            alert(
                `Application ${status} Successfully ✅`
            );

            fetchApplicants();

        } catch (error) {

            console.log(error);

            alert(
                "❌ Failed to update status."
            );

        }

    };


    // ============================
    // Open Interview Form
    // ============================

    const openInterviewForm = (application) => {

        setSelectedApplication(application);

        setInterviewDate("");
        setInterviewTime("");
        setMode("ONLINE");
        setMeetingLink("");
        setMessage("");

        setShowInterviewForm(true);

    };


    // ============================
    // Schedule Interview
    // ============================

    const scheduleInterview = async (e) => {

        e.preventDefault();

        if (!selectedApplication) {
            return;
        }

        if (!interviewDate || !interviewTime) {

            alert("Please select interview date and time.");

            return;

        }

        if (
            mode === "ONLINE" &&
            !meetingLink.trim()
        ) {

            alert("Please enter the meeting link.");

            return;

        }

        try {

            const token = localStorage.getItem("token");

            await api.post(
                `/api/interviews/schedule/${selectedApplication.id}`,
                {
                    interviewDate: interviewDate,
                    interviewTime: interviewTime,
                    mode: mode,
                    meetingLink: meetingLink,
                    message: message,
                },
                {
                    headers: {
                        Authorization: `Bearer ${token}`,
                    },
                }
            );

            alert(
                "🎉 Interview Scheduled Successfully!"
            );

            setShowInterviewForm(false);
            setSelectedApplication(null);
            fetchApplicants();

        } catch (error) {

            console.log(error);

            alert(
                error.response?.data ||
                "❌ Failed to schedule interview."
            );

        }

    };


    return (

        <RecruiterLayout>

            {/* ============================
                Heading
            ============================ */}

            <div className="mb-8">

                <h1 className="text-4xl font-bold text-slate-800">
                    👥 Applicants
                </h1>

                <p className="text-slate-500 mt-2">
                    Review candidates who applied for this job.
                </p>

            </div>


            {/* ============================
                Applicants
            ============================ */}

            <div className="space-y-6">

                {applications.length === 0 ? (

                    <div className="bg-white rounded-2xl shadow-sm border border-slate-200 p-8 text-center">

                        <p className="text-slate-500">
                            No applicants yet.
                        </p>

                    </div>

                ) : (

                    applications.map((application) => (

                        <div
                            key={application.id}
                            className="bg-white rounded-2xl shadow-sm border border-slate-200 p-6"
                        >

                            <div className="flex justify-between items-center gap-6">

                                {/* Candidate Details */}

                                <div>

                                    <h2 className="text-2xl font-bold text-slate-800">
                                        👤 {application.candidate.name}
                                    </h2>

                                    <p className="text-slate-500 mt-2">
                                        📧 {application.candidate.email}
                                    </p>

                                    <p className="mt-3">

                                        Status :

                                        <span
                                            className={`font-semibold ml-2 ${
                                                application.status === "SHORTLISTED"
                                                    ? "text-green-600"
                                                    : application.status === "REJECTED"
                                                    ? "text-red-600"
                                                    : "text-blue-600"
                                            }`}
                                        >
                                            {application.status}
                                        </span>

                                    </p>

                                    <p className="text-sm text-slate-400 mt-2">
                                        📅 Applied on:{" "}
                                        {application.appliedDate}
                                    </p>

                                </div>


                                {/* Actions */}

                                <div className="flex flex-wrap gap-3 justify-end">

                                    {/* View Resume */}

                                    <button
                                        onClick={() =>
                                            viewResume(application.id)
                                        }
                                        disabled={loadingResume}
                                        className="bg-blue-600 hover:bg-blue-700 text-white px-5 py-2 rounded-xl font-semibold transition disabled:opacity-50"
                                    >
                                        📄 View Resume
                                    </button>


                                    {/* Shortlist */}

                                    {application.status === "APPLIED" && (

                                        <button
                                            onClick={() =>
                                                updateStatus(
                                                    application.id,
                                                    "SHORTLISTED"
                                                )
                                            }
                                            className="bg-green-600 hover:bg-green-700 text-white px-5 py-2 rounded-xl font-semibold transition"
                                        >
                                            ✅ Shortlist
                                        </button>

                                    )}


                                    {/* Schedule Interview */}

{application.status === "SHORTLISTED" && (

    <button
        onClick={() =>
            openInterviewForm(application)
        }
        className="bg-purple-600 hover:bg-purple-700 text-white px-5 py-2 rounded-xl font-semibold transition"
    >
        📅 Schedule Interview
    </button>

)}


{/* Interview Scheduled */}

{application.status === "INTERVIEW" && (

    <button
        disabled
        className="bg-green-600 text-white px-5 py-2 rounded-xl font-semibold cursor-default"
    >
        ✅ Interview Scheduled
    </button>

)}


                                    {/* Reject */}

                                    {application.status !== "REJECTED" && (

                                        <button
                                            onClick={() =>
                                                updateStatus(
                                                    application.id,
                                                    "REJECTED"
                                                )
                                            }
                                            className="bg-red-600 hover:bg-red-700 text-white px-5 py-2 rounded-xl font-semibold transition"
                                        >
                                            ❌ Reject
                                        </button>

                                    )}

                                </div>

                            </div>

                        </div>

                    ))

                )}

            </div>


            {/* ============================
                Interview Modal
            ============================ */}

            {showInterviewForm && (

                <div className="fixed inset-0 bg-black/40 flex items-center justify-center z-50 p-4">

                    <div className="bg-white rounded-2xl shadow-xl w-full max-w-xl p-8 max-h-[90vh] overflow-y-auto">

                        {/* Modal Heading */}

                        <div className="flex justify-between items-center mb-6">

                            <div>

                                <h2 className="text-2xl font-bold text-slate-800">
                                    📅 Schedule Interview
                                </h2>

                                {selectedApplication && (

                                    <p className="text-slate-500 mt-1">
                                        Candidate:{" "}
                                        <span className="font-semibold">
                                            {selectedApplication.candidate.name}
                                        </span>
                                    </p>

                                )}

                            </div>

                            <button
                                onClick={() =>
                                    setShowInterviewForm(false)
                                }
                                className="text-slate-400 hover:text-red-500 text-2xl"
                            >
                                ✕
                            </button>

                        </div>


                        <form
                            onSubmit={scheduleInterview}
                            className="space-y-5"
                        >

                            {/* Date */}

                            <div>

                                <label className="block text-sm font-semibold text-slate-700 mb-2">
                                    📅 Interview Date
                                </label>

                                <input
                                    type="date"
                                    value={interviewDate}
                                    onChange={(e) =>
                                        setInterviewDate(e.target.value)
                                    }
                                    min={
                                        new Date()
                                            .toISOString()
                                            .split("T")[0]
                                    }
                                    className="w-full border border-slate-300 rounded-xl px-4 py-3 focus:outline-none focus:ring-2 focus:ring-blue-500"
                                    required
                                />

                            </div>


                            {/* Time */}

                            <div>

                                <label className="block text-sm font-semibold text-slate-700 mb-2">
                                    🕐 Interview Time
                                </label>

                                <input
                                    type="time"
                                    value={interviewTime}
                                    onChange={(e) =>
                                        setInterviewTime(e.target.value)
                                    }
                                    className="w-full border border-slate-300 rounded-xl px-4 py-3 focus:outline-none focus:ring-2 focus:ring-blue-500"
                                    required
                                />

                            </div>


                            {/* Mode */}

                            <div>

                                <label className="block text-sm font-semibold text-slate-700 mb-2">
                                    💻 Interview Mode
                                </label>

                                <select
                                    value={mode}
                                    onChange={(e) =>
                                        setMode(e.target.value)
                                    }
                                    className="w-full border border-slate-300 rounded-xl px-4 py-3 bg-white focus:outline-none focus:ring-2 focus:ring-blue-500"
                                >

                                    <option value="ONLINE">
                                        Online
                                    </option>

                                    <option value="OFFLINE">
                                        Offline
                                    </option>

                                </select>

                            </div>


                            {/* Meeting Link */}

                            {mode === "ONLINE" && (

                                <div>

                                    <label className="block text-sm font-semibold text-slate-700 mb-2">
                                        🔗 Meeting Link
                                    </label>

                                    <input
                                        type="url"
                                        value={meetingLink}
                                        onChange={(e) =>
                                            setMeetingLink(e.target.value)
                                        }
                                        placeholder="https://meet.google.com/..."
                                        className="w-full border border-slate-300 rounded-xl px-4 py-3 focus:outline-none focus:ring-2 focus:ring-blue-500"
                                        required
                                    />

                                </div>

                            )}


                            {/* Message */}

                            <div>

                                <label className="block text-sm font-semibold text-slate-700 mb-2">
                                    📝 Message
                                </label>

                                <textarea
                                    value={message}
                                    onChange={(e) =>
                                        setMessage(e.target.value)
                                    }
                                    placeholder="Add instructions or additional information..."
                                    rows="4"
                                    className="w-full border border-slate-300 rounded-xl px-4 py-3 resize-none focus:outline-none focus:ring-2 focus:ring-blue-500"
                                />

                            </div>


                            {/* Buttons */}

                            <div className="flex justify-end gap-3 pt-3">

                                <button
                                    type="button"
                                    onClick={() =>
                                        setShowInterviewForm(false)
                                    }
                                    className="px-6 py-3 rounded-xl border border-slate-300 text-slate-700 hover:bg-slate-100 font-semibold"
                                >
                                    Cancel
                                </button>

                                <button
                                    type="submit"
                                    className="bg-purple-600 hover:bg-purple-700 text-white px-6 py-3 rounded-xl font-semibold"
                                >
                                    📅 Schedule Interview
                                </button>

                            </div>

                        </form>

                    </div>

                </div>

            )}

        </RecruiterLayout>

    );

}

export default Applicants;