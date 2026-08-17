import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";

import api from "../services/api";

function MyOfferLetter() {

    const { offerId } = useParams();

    const [offer, setOffer] = useState(null);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");


    // ============================
    // Fetch Specific Offer Letter
    // ============================

    useEffect(() => {

        const fetchOfferLetter = async () => {

            try {

                if (!offerId) {

                    setError(
                        "Offer letter ID is missing."
                    );

                    return;
                }


                const token =
                    localStorage.getItem("token");


                const response = await api.get(
                    `/api/offers/my/${offerId}`,
                    {
                        headers: {
                            Authorization:
                                `Bearer ${token}`,
                        },
                    }
                );


                setOffer(response.data);


            } catch (error) {

                console.log(error);

                setError(
                    error.response?.data ||
                    "Unable to load offer letter."
                );

            } finally {

                setLoading(false);

            }

        };


        fetchOfferLetter();

    }, [offerId]);


    // ============================
    // Loading
    // ============================

    if (loading) {

        return (

            <div className="min-h-screen bg-slate-950 flex items-center justify-center px-4">

                <div className="bg-slate-900 border border-slate-700 rounded-2xl px-8 py-6 shadow-xl">

                    <p className="text-slate-300 text-lg">
                        Loading offer letter...
                    </p>

                </div>

            </div>

        );

    }


    // ============================
    // No Offer
    // ============================

    if (error || !offer) {

        return (

            <div className="min-h-screen bg-slate-950 flex items-center justify-center px-4">

                <div className="bg-slate-900 rounded-2xl shadow-xl border border-slate-700 p-10 text-center max-w-md w-full">

                    <div className="text-5xl mb-4">
                        📄
                    </div>

                    <h2 className="text-2xl font-bold text-white">
                        No Offer Letter
                    </h2>

                    <p className="text-slate-400 mt-3">
                        {error ||
                            "You have not received an offer letter yet."}
                    </p>

                </div>

            </div>

        );

    }


    // ============================
    // Offer Letter
    // ============================

    return (

        <div className="min-h-screen bg-slate-950 px-4 py-8 md:px-8">

            <div className="max-w-4xl mx-auto">


                {/* ============================
                    Heading
                ============================ */}

                <div className="mb-8">

                    <div className="flex items-center gap-3">

                        <div className="w-12 h-12 rounded-xl bg-blue-600/20 border border-blue-500/30 flex items-center justify-center text-2xl">
                            📄
                        </div>

                        <div>

                            <h1 className="text-3xl md:text-4xl font-bold text-white">
                                Offer Letter
                            </h1>

                            <p className="text-slate-400 mt-1">
                                Congratulations! You have been selected.
                            </p>

                        </div>

                    </div>

                </div>


                {/* ============================
                    Main Offer Card
                ============================ */}

                <div className="bg-slate-900 rounded-3xl shadow-2xl border border-slate-700 overflow-hidden">


                    {/* ============================
                        Header
                    ============================ */}

                    <div className="bg-blue-950/60 border-b border-blue-900/70 px-6 md:px-8 py-9 text-center">

                        <div className="w-16 h-16 mx-auto rounded-full bg-blue-600/20 border border-blue-500/30 flex items-center justify-center text-4xl mb-4">
                            🎉
                        </div>

                        <h2 className="text-2xl md:text-3xl font-bold text-white">
                            Congratulations!
                        </h2>

                        <p className="text-slate-300 mt-2">
                            We are pleased to offer you a position.
                        </p>

                    </div>


                    {/* ============================
                        Details
                    ============================ */}

                    <div className="p-6 md:p-8 space-y-4">


                        {/* Company */}

                        <div className="bg-slate-800/70 border border-slate-700 rounded-2xl p-5">

                            <p className="text-sm text-slate-400">
                                Company
                            </p>

                            <p className="text-xl font-bold text-white mt-1">
                                {offer.application?.job?.company}
                            </p>

                        </div>


                        {/* Position */}

                        <div className="bg-slate-800/70 border border-slate-700 rounded-2xl p-5">

                            <p className="text-sm text-slate-400">
                                Position
                            </p>

                            <p className="text-xl font-bold text-white mt-1">
                                {offer.position}
                            </p>

                        </div>


                        {/* Salary */}

                        <div className="bg-emerald-950/50 border border-emerald-800/60 rounded-2xl p-5">

                            <p className="text-sm text-slate-400">
                                Offered Salary
                            </p>

                            <p className="text-xl font-bold text-emerald-400 mt-1">
                                {offer.salary}
                            </p>

                        </div>


                        {/* Offer Date */}

                        <div className="bg-slate-800/70 border border-slate-700 rounded-2xl p-5">

                            <p className="text-sm text-slate-400">
                                Offer Date
                            </p>

                            <p className="text-xl font-bold text-white mt-1">
                                {offer.offerDate}
                            </p>

                        </div>


                        {/* ============================
                            Recruiter Message
                        ============================ */}

                        {offer.message && (

                            <div className="bg-blue-950/60 border border-blue-800/60 rounded-2xl p-6">

                                <p className="text-sm font-semibold text-blue-400 mb-2">
                                    📝 Message from Recruiter
                                </p>

                                <p className="text-slate-200 leading-relaxed">
                                    {offer.message}
                                </p>

                            </div>

                        )}


                        {/* ============================
                            Response Notice
                        ============================ */}

                        <div className="bg-amber-950/40 border border-amber-800/60 rounded-2xl p-6 text-center mt-6">

                            <p className="text-lg font-bold text-amber-300">
                                ⏳ Please respond within 3 days
                            </p>

                            <p className="text-slate-300 mt-2">
                                Please reply within 3 days whether you
                                accept or reject this offer.
                            </p>

                        </div>


                    </div>

                </div>


                {/* ============================
                    Footer
                ============================ */}

                <p className="text-center text-slate-500 text-sm mt-6">
                    TalentSync • Offer Letter
                </p>

            </div>

        </div>

    );

}

export default MyOfferLetter;