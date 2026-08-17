import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import Sidebar from "../components/Sidebar";
import Navbar from "../components/Navbar";
import api from "../services/api";

function InterviewPreparation() {

    const { interviewId } = useParams();
    const navigate = useNavigate();

    const [interview, setInterview] = useState(null);
    const [loading, setLoading] = useState(true);

    const [cameraStatus, setCameraStatus] =
        useState("Checking...");

    const [micStatus, setMicStatus] =
        useState("Checking...");

    const [internetStatus, setInternetStatus] =
        useState("Checking...");

    const [understood, setUnderstood] =
        useState(false);


    // ============================
    // Fetch Interview
    // ============================

    useEffect(() => {

        const fetchInterview = async () => {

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

                const foundInterview =
                    response.data.find(
                        (item) =>
                            item.id === Number(interviewId)
                    );

                if (!foundInterview) {

                    alert(
                        "Interview not found."
                    );

                    navigate("/my-interviews");

                    return;

                }

                setInterview(foundInterview);

            } catch (error) {

                console.log(error);

                alert(
                    "Unable to load interview details."
                );

                navigate("/my-interviews");

            } finally {

                setLoading(false);

            }

        };

        fetchInterview();

    }, [interviewId, navigate]);


    // ============================
    // Camera Check
    // ============================

    const checkCamera = async () => {

        try {

            const stream =
                await navigator.mediaDevices.getUserMedia(
                    {
                        video: true,
                    }
                );

            setCameraStatus(
                "Camera ready"
            );

            stream
                .getTracks()
                .forEach(
                    (track) =>
                        track.stop()
                );

        } catch (error) {

            console.log(error);

            setCameraStatus(
                "Camera permission required"
            );

        }

    };


    // ============================
    // Microphone Check
    // ============================

    const checkMicrophone = async () => {

        try {

            const stream =
                await navigator.mediaDevices.getUserMedia(
                    {
                        audio: true,
                    }
                );

            setMicStatus(
                "Microphone ready"
            );

            stream
                .getTracks()
                .forEach(
                    (track) =>
                        track.stop()
                );

        } catch (error) {

            console.log(error);

            setMicStatus(
                "Microphone permission required"
            );

        }

    };


    // ============================
    // Internet Check
    // ============================

    const checkInternet = () => {

        if (navigator.onLine) {

            setInternetStatus(
                "Internet connection available"
            );

        } else {

            setInternetStatus(
                "No internet connection"
            );

        }

    };


    // ============================
    // Run Checks
    // ============================

    useEffect(() => {

        if (!loading && interview) {

            checkCamera();
            checkMicrophone();
            checkInternet();

        }

    }, [loading, interview]);


    // ============================
    // Continue Interview
    // ============================

    const continueInterview = () => {

        if (!understood) {

            return;

        }

        navigate(
            `/interview-room/${interview.id}`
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
                            Loading interview...
                        </p>

                    </div>

                </div>

            </div>

        );

    }


    if (!interview) {
        return null;
    }


    return (

        <div className="flex min-h-screen bg-slate-100">

            <Sidebar />

            <div className="flex-1 min-w-0">

                <Navbar />

                <main className="p-10">

                    <div className="max-w-5xl mx-auto">


                        {/* ============================
                            Heading
                        ============================ */}

                        <div className="mb-8">

                            <h1 className="text-4xl font-bold text-slate-800">
                                🎥 Interview Preparation
                            </h1>

                            <p className="text-slate-500 mt-2">
                                Please complete the checks
                                before entering your interview.
                            </p>

                        </div>


                        {/* ============================
                            Interview Details
                        ============================ */}

                        <div className="bg-white rounded-3xl border border-slate-200 shadow-sm p-8 mb-7">

                            <h2 className="text-2xl font-bold text-slate-800 mb-6">
                                📋 Interview Details
                            </h2>

                            <div className="grid grid-cols-1 md:grid-cols-2 gap-5">

                                <div className="bg-slate-50 rounded-2xl p-5">

                                    <p className="text-sm text-slate-500">
                                        Company
                                    </p>

                                    <p className="text-xl font-bold text-slate-800 mt-1">
                                        {interview.application?.job?.company}
                                    </p>

                                </div>


                                <div className="bg-slate-50 rounded-2xl p-5">

                                    <p className="text-sm text-slate-500">
                                        Position
                                    </p>

                                    <p className="text-xl font-bold text-slate-800 mt-1">
                                        {interview.application?.job?.title}
                                    </p>

                                </div>


                                <div className="bg-slate-50 rounded-2xl p-5">

                                    <p className="text-sm text-slate-500">
                                        Interview Date
                                    </p>

                                    <p className="text-xl font-bold text-slate-800 mt-1">
                                        {interview.interviewDate}
                                    </p>

                                </div>


                                <div className="bg-slate-50 rounded-2xl p-5">

                                    <p className="text-sm text-slate-500">
                                        Interview Time
                                    </p>

                                    <p className="text-xl font-bold text-slate-800 mt-1">
                                        {interview.interviewTime}
                                    </p>

                                </div>


                                <div className="bg-slate-50 rounded-2xl p-5">

                                    <p className="text-sm text-slate-500">
                                        Interview Mode
                                    </p>

                                    <p className="text-xl font-bold text-slate-800 mt-1">
                                        💻 {interview.mode}
                                    </p>

                                </div>

                            </div>

                        </div>


                        {/* ============================
                            System Checks
                        ============================ */}

                        <div className="bg-white rounded-3xl border border-slate-200 shadow-sm p-8 mb-7">

                            <h2 className="text-2xl font-bold text-slate-800 mb-6">
                                🔧 System Check
                            </h2>


                            {/* Camera */}

                            <div className="flex items-center justify-between bg-slate-50 rounded-2xl p-5 mb-4">

                                <div className="flex items-center gap-4">

                                    <span className="text-3xl">
                                        🎥
                                    </span>

                                    <div>

                                        <p className="font-bold text-slate-800">
                                            Camera
                                        </p>

                                        <p className="text-sm text-slate-500">
                                            {cameraStatus}
                                        </p>

                                    </div>

                                </div>

                                <span
                                    className={
                                        cameraStatus ===
                                        "Camera ready"
                                            ? "text-green-600 font-bold"
                                            : "text-orange-600 font-semibold"
                                    }
                                >
                                    {cameraStatus ===
                                    "Camera ready"
                                        ? "✓ Ready"
                                        : "Check"}
                                </span>

                            </div>


                            {/* Microphone */}

                            <div className="flex items-center justify-between bg-slate-50 rounded-2xl p-5 mb-4">

                                <div className="flex items-center gap-4">

                                    <span className="text-3xl">
                                        🎤
                                    </span>

                                    <div>

                                        <p className="font-bold text-slate-800">
                                            Microphone
                                        </p>

                                        <p className="text-sm text-slate-500">
                                            {micStatus}
                                        </p>

                                    </div>

                                </div>

                                <span
                                    className={
                                        micStatus ===
                                        "Microphone ready"
                                            ? "text-green-600 font-bold"
                                            : "text-orange-600 font-semibold"
                                    }
                                >
                                    {micStatus ===
                                    "Microphone ready"
                                        ? "✓ Ready"
                                        : "Check"}
                                </span>

                            </div>


                            {/* Internet */}

                            <div className="flex items-center justify-between bg-slate-50 rounded-2xl p-5">

                                <div className="flex items-center gap-4">

                                    <span className="text-3xl">
                                        🌐
                                    </span>

                                    <div>

                                        <p className="font-bold text-slate-800">
                                            Internet Connection
                                        </p>

                                        <p className="text-sm text-slate-500">
                                            {internetStatus}
                                        </p>

                                    </div>

                                </div>

                                <span
                                    className={
                                        internetStatus ===
                                        "Internet connection available"
                                            ? "text-green-600 font-bold"
                                            : "text-red-600 font-semibold"
                                    }
                                >
                                    {internetStatus ===
                                    "Internet connection available"
                                        ? "✓ Connected"
                                        : "Offline"}
                                </span>

                            </div>

                        </div>


                        {/* ============================
                            Important Instructions
                        ============================ */}

                        <div className="bg-white rounded-3xl border border-slate-200 shadow-sm p-8 mb-7">

                            <h2 className="text-2xl font-bold text-slate-800 mb-6">
                                ⚠️ Important Instructions
                            </h2>

                            <div className="space-y-4 text-slate-600">

                                <p>
                                    🎥 Keep your camera enabled
                                    during the interview.
                                </p>

                                <p>
                                    🎤 Keep your microphone
                                    available and working.
                                </p>

                                <p>
                                    🌐 Make sure you have a
                                    stable internet connection.
                                </p>

                                <p>
                                    💻 Use a laptop or desktop
                                    computer for the interview.
                                </p>

                                <p>
                                    🔇 Sit in a quiet and
                                    well-lit environment.
                                </p>

                                <p>
                                    📱 Do not use your mobile
                                    phone or unauthorized
                                    devices during the interview.
                                </p>

                                <p>
                                    🔄 Do not refresh or close
                                    the interview window once
                                    the interview begins.
                                </p>

                                <p>
                                    ⏰ Join the interview within
                                    the scheduled time window.
                                </p>

                                <p>
                                    🔒 You can attempt this
                                    interview only once.
                                </p>

                            </div>


                            {/* ============================
                                Anti Cheating Warning
                            ============================ */}

                            <div className="mt-7 bg-red-50 border border-red-200 rounded-2xl p-6">

                                <h3 className="text-lg font-bold text-red-700">
                                    🚨 Anti-Cheating Policy
                                </h3>

                                <p className="text-red-600 mt-3 leading-relaxed">

                                    Any kind of cheating,
                                    impersonation, unauthorized
                                    assistance, use of prohibited
                                    devices, or other unfair
                                    practices during the interview
                                    may result in permanent
                                    disqualification and a permanent
                                    ban from participating in future
                                    recruitment opportunities with
                                    our company.

                                </p>

                            </div>


                            {/* ============================
                                Confirmation
                            ============================ */}

                            <label className="flex items-start gap-3 mt-7 cursor-pointer">

                                <input
                                    type="checkbox"
                                    checked={understood}
                                    onChange={(e) =>
                                        setUnderstood(
                                            e.target.checked
                                        )
                                    }
                                    className="mt-1 w-5 h-5"
                                />

                                <span className="text-slate-700">

                                    I have read and understood
                                    all the interview instructions
                                    and agree to follow the interview
                                    rules.

                                </span>

                            </label>

                        </div>


                        {/* ============================
                            Continue
                        ============================ */}

                        <div className="flex justify-between items-center">

                            <button
                                onClick={() =>
                                    navigate(
                                        "/my-interviews"
                                    )
                                }
                                className="px-6 py-3 rounded-xl bg-slate-200 hover:bg-slate-300 text-slate-700 font-semibold"
                            >
                                ← Back to My Interviews
                            </button>


                            <button
                                onClick={continueInterview}
                                disabled={!understood}
                                className={`px-8 py-3 rounded-xl font-bold transition ${
                                    understood
                                        ? "bg-blue-600 hover:bg-blue-700 text-white"
                                        : "bg-slate-200 text-slate-400 cursor-not-allowed"
                                }`}
                            >
                                Continue to Interview →
                            </button>

                        </div>

                    </div>

                </main>

            </div>

        </div>

    );

}

export default InterviewPreparation;