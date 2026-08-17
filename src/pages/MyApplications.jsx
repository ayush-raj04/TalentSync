import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import DashboardLayout from "../components/DashboardLayout";
import api from "../services/api";

function MyApplications() {

    const [applications, setApplications] = useState([]);
    const [loading, setLoading] = useState(true);
    const [withdrawing, setWithdrawing] = useState(false);
    const [offerLoading, setOfferLoading] = useState(null);

    const navigate = useNavigate();


    // ============================
    // Fetch Applications
    // ============================

    const fetchApplications = async () => {

        try {

            const token =
                localStorage.getItem("token");

            const response = await api.get(
                "/api/applications/my",
                {
                    headers: {
                        Authorization:
                            `Bearer ${token}`,
                    },
                }
            );

            setApplications(response.data);

        } catch (error) {

            console.log(error);

        } finally {

            setLoading(false);

        }

    };


    useEffect(() => {

        fetchApplications();

    }, []);


    // ============================
    // Withdraw Application
    // ============================

    const handleWithdraw = async (
        applicationId
    ) => {

        const confirmWithdraw =
            window.confirm(
                "Are you sure you want to withdraw this application?"
            );


        if (!confirmWithdraw) {
            return;
        }


        try {

            setWithdrawing(true);

            const token =
                localStorage.getItem("token");


            await api.delete(
                `/api/applications/${applicationId}/withdraw`,
                {
                    headers: {
                        Authorization:
                            `Bearer ${token}`,
                    },
                }
            );


            alert(
                "↩️ Application withdrawn successfully."
            );


            await fetchApplications();

        } catch (error) {

            console.log(error);

            alert(
                error.response?.data ||
                "❌ Failed to withdraw application."
            );

        } finally {

            setWithdrawing(false);

        }

    };


    // ============================
    // Open Specific Offer Letter
    // ============================

    const handleViewOffer = async (
        applicationId
    ) => {

        try {

            setOfferLoading(applicationId);


            const token =
                localStorage.getItem("token");


            // Get offer belonging to
            // this exact application

            const response = await api.get(
                `/api/offers/application/${applicationId}`,
                {
                    headers: {
                        Authorization:
                            `Bearer ${token}`,
                    },
                }
            );


            const offer =
                response.data;


            // Open exact offer ID

            if (offer?.id) {

               navigate(`/my-offer-letter/${offer.id}`);
            } else {

                alert(
                    "❌ Offer letter ID not found."
                );

            }


        } catch (error) {

            console.log(error);

            alert(
                error.response?.data ||
                "❌ Offer letter not found."
            );

        } finally {

            setOfferLoading(null);

        }

    };


    // ============================
    // Status Style
    // ============================

    const getStatusStyle = (status) => {

        switch (status) {

            case "SHORTLISTED":
                return "bg-green-100 text-green-700";

            case "INTERVIEW":
                return "bg-blue-100 text-blue-700";

            case "SELECTED":
                return "bg-emerald-100 text-emerald-700";

            case "REJECTED":
                return "bg-red-100 text-red-700";

            case "APPLIED":
            default:
                return "bg-yellow-100 text-yellow-700";

        }

    };


    // ============================
    // Status Text
    // ============================

    const getStatusText = (status) => {

        switch (status) {

            case "SHORTLISTED":
                return "🟢 Shortlisted";

            case "INTERVIEW":
                return "🔵 Interview";

            case "SELECTED":
                return "🎉 Selected";

            case "REJECTED":
                return "🔴 Rejected";

            case "APPLIED":
            default:
                return "🟡 Applied";

        }

    };


    // ============================
    // Loading
    // ============================

    if (loading) {

        return (

            <DashboardLayout>

                <div className="bg-white rounded-2xl border border-slate-200 shadow-sm p-8 text-center">

                    <p className="text-slate-500">
                        Loading your applications...
                    </p>

                </div>

            </DashboardLayout>

        );

    }


    return (

        <DashboardLayout>


            {/* ============================
                Heading
            ============================ */}

            <div className="mb-8">

                <h1 className="text-4xl font-bold text-slate-800">
                    📋 My Applications
                </h1>

                <p className="text-slate-500 mt-2">
                    Track all the jobs you have applied for.
                </p>

            </div>


            {/* ============================
                No Applications
            ============================ */}

            {applications.length === 0 ? (

                <div className="bg-white rounded-2xl border border-slate-200 shadow-sm p-10 text-center">

                    <div className="text-5xl mb-4">
                        📭
                    </div>

                    <h2 className="text-2xl font-bold text-slate-800">
                        No Applications Yet
                    </h2>

                    <p className="text-slate-500 mt-2">
                        You haven't applied for any jobs yet.
                    </p>

                </div>

            ) : (


                /* ============================
                   Applications
                ============================ */

                <div className="space-y-6">

                    {applications.map(
                        (application) => (

                            <div
                                key={application.id}
                                className="bg-white rounded-2xl border border-slate-200 shadow-sm p-7"
                            >


                                {/* ============================
                                    Top Section
                                ============================ */}

                                <div className="flex justify-between items-start gap-6">


                                    {/* Job Details */}

                                    <div>

                                        <h2 className="text-2xl font-bold text-slate-800">
                                            💼 {application.job?.title}
                                        </h2>

                                        <p className="text-lg text-slate-600 mt-2">
                                            🏢 {application.job?.company}
                                        </p>

                                        <p className="text-slate-500 mt-1">
                                            📍 {application.job?.location}
                                        </p>

                                        <p className="text-sm text-slate-400 mt-4">
                                            📅 Applied on:{" "}
                                            {application.appliedDate}
                                        </p>

                                    </div>


                                    {/* Status */}

                                    <div
                                        className={`px-4 py-2 rounded-full font-semibold whitespace-nowrap ${getStatusStyle(
                                            application.status
                                        )}`}
                                    >

                                        {getStatusText(
                                            application.status
                                        )}

                                    </div>

                                </div>


                                {/* ============================
                                    Bottom Section
                                ============================ */}

                                <div className="border-t border-slate-100 mt-6 pt-5 flex justify-between items-center gap-4">


                                    <p className="text-sm text-slate-500">
                                        Application ID: #{application.id}
                                    </p>


                                    <div className="flex gap-3">


                                        {/* ============================
                                            Offer Letter
                                        ============================ */}

                                        {application.status ===
                                            "SELECTED" && (

                                            <button
                                                onClick={() =>
                                                    handleViewOffer(
                                                        application.id
                                                    )
                                                }
                                                disabled={
                                                    offerLoading ===
                                                    application.id
                                                }
                                                className="px-5 py-2 rounded-xl bg-green-600 text-white font-semibold hover:bg-green-700 transition disabled:opacity-50"
                                            >

                                                {offerLoading ===
                                                application.id
                                                    ? "Opening..."
                                                    : "📄 View Offer Letter"}

                                            </button>

                                        )}


                                        {/* ============================
                                            Withdraw
                                        ============================ */}

                                        {application.status ===
                                            "APPLIED" && (

                                            <button
                                                onClick={() =>
                                                    handleWithdraw(
                                                        application.id
                                                    )
                                                }
                                                disabled={
                                                    withdrawing
                                                }
                                                className="px-5 py-2 rounded-xl bg-red-50 text-red-600 border border-red-200 font-semibold hover:bg-red-100 transition disabled:opacity-50"
                                            >

                                                ↩️ Withdraw Application

                                            </button>

                                        )}

                                    </div>

                                </div>

                            </div>

                        )
                    )}

                </div>

            )}

        </DashboardLayout>

    );

}

export default MyApplications;