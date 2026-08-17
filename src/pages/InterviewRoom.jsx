import { useEffect, useRef, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import Sidebar from "../components/Sidebar";
import Navbar from "../components/Navbar";
import api from "../services/api";

function InterviewRoom() {

    const { interviewId } = useParams();
    const navigate = useNavigate();

    const videoRef = useRef(null);

    const [interview, setInterview] = useState(null);

    const [cameraReady, setCameraReady] = useState(false);
    const [micReady, setMicReady] = useState(false);
    const [internetReady, setInternetReady] =
        useState(navigator.onLine);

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

                    alert("Interview not found.");

                    navigate("/my-interviews");

                    return;
                }

                setInterview(foundInterview);

            } catch (error) {

                console.log(error);

                alert("Unable to load interview.");

                navigate("/my-interviews");

            }

        };

        fetchInterview();

    }, [interviewId, navigate]);


    // ============================
    // Camera + Microphone
    // ============================

    useEffect(() => {

        let stream;

        const startMedia = async () => {

            try {

                stream =
                    await navigator.mediaDevices.getUserMedia({
                        video: true,
                        audio: true,
                    });

                if (videoRef.current) {

                    videoRef.current.srcObject =
                        stream;

                }

                setCameraReady(true);
                setMicReady(true);

            } catch (error) {

                console.log(error);

                alert(
                    "Camera and microphone permission is required."
                );

            }

        };

        startMedia();

        return () => {

            if (stream) {

                stream
                    .getTracks()
                    .forEach(
                        (track) =>
                            track.stop()
                    );

            }

        };

    }, []);


    // ============================
    // Internet Status
    // ============================

    useEffect(() => {

        const handleOnline = () => {
            setInternetReady(true);
        };

        const handleOffline = () => {
            setInternetReady(false);
        };

        window.addEventListener(
            "online",
            handleOnline
        );

        window.addEventListener(
            "offline",
            handleOffline
        );

        return () => {

            window.removeEventListener(
                "online",
                handleOnline
            );

            window.removeEventListener(
                "offline",
                handleOffline
            );

        };

    }, []);


    // ============================
    // Loading
    // ============================

    if (!interview) {

        return (

            <div className="flex min-h-screen bg-slate-100">

                <Sidebar />

                <div className="flex-1">

                    <Navbar />

                    <div className="p-10 text-center">

                        <p className="text-slate-500 text-lg">
                            Loading interview room...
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

                <main className="p-8">

                    <div className="max-w-6xl mx-auto">


                        {/* ============================
                            Header
                        ============================ */}

                        <div className="bg-white rounded-3xl border border-slate-200 shadow-sm p-7 mb-6">

                            <div className="flex justify-between items-center">

                                <div>

                                    <h1 className="text-3xl font-bold text-slate-800">
                                        🎥 Interview Room
                                    </h1>

                                    <p className="text-slate-500 mt-2">

                                        {
                                            interview.application
                                                ?.job?.company
                                        }

                                        {" • "}

                                        {
                                            interview.application
                                                ?.job?.title
                                        }

                                    </p>

                                </div>

                                <span className="bg-green-100 text-green-700 px-5 py-2 rounded-full font-bold">

                                    🟢 Interview Active

                                </span>

                            </div>

                        </div>


                        {/* ============================
                            Main Room
                        ============================ */}

                        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">


                            {/* ============================
                                Video
                            ============================ */}

                            <div className="lg:col-span-2 bg-slate-900 rounded-3xl overflow-hidden shadow-sm">

                                <div className="aspect-video relative">

                                    <video
                                        ref={videoRef}
                                        autoPlay
                                        muted
                                        playsInline
                                        className="w-full h-full object-cover"
                                    />

                                    <div className="absolute bottom-4 left-4 bg-black/60 text-white px-4 py-2 rounded-xl">

                                        👤 You

                                    </div>

                                </div>

                            </div>


                            {/* ============================
                                Interview Details
                            ============================ */}

                            <div className="bg-white rounded-3xl border border-slate-200 shadow-sm p-6">

                                <h2 className="text-xl font-bold text-slate-800 mb-5">

                                    📋 Interview Details

                                </h2>


                                <div className="space-y-4">


                                    {/* Company */}

                                    <div>

                                        <p className="text-sm text-slate-500">
                                            Company
                                        </p>

                                        <p className="font-bold text-slate-800">

                                            {
                                                interview.application
                                                    ?.job?.company
                                            }

                                        </p>

                                    </div>


                                    {/* Position */}

                                    <div>

                                        <p className="text-sm text-slate-500">
                                            Position
                                        </p>

                                        <p className="font-bold text-slate-800">

                                            {
                                                interview.application
                                                    ?.job?.title
                                            }

                                        </p>

                                    </div>


                                    {/* Date */}

                                    <div>

                                        <p className="text-sm text-slate-500">
                                            Date
                                        </p>

                                        <p className="font-bold text-slate-800">

                                            {
                                                interview.interviewDate
                                            }

                                        </p>

                                    </div>


                                    {/* Time */}

                                    <div>

                                        <p className="text-sm text-slate-500">
                                            Time
                                        </p>

                                        <p className="font-bold text-slate-800">

                                            {
                                                interview.interviewTime
                                            }

                                        </p>

                                    </div>


                                    {/* Mode */}

                                    <div>

                                        <p className="text-sm text-slate-500">
                                            Mode
                                        </p>

                                        <p className="font-bold text-slate-800">

                                            💻 {interview.mode}

                                        </p>

                                    </div>

                                </div>


                                {/* ============================
                                    System Status
                                ============================ */}

                                <div className="border-t border-slate-200 mt-6 pt-5">

                                    <h3 className="font-bold text-slate-800 mb-4">

                                        System Status

                                    </h3>


                                    <div className="space-y-3">


                                        {/* Camera */}

                                        <p
                                            className={
                                                cameraReady
                                                    ? "text-green-600"
                                                    : "text-red-600"
                                            }
                                        >

                                            🎥 Camera{" "}

                                            {
                                                cameraReady
                                                    ? "Connected"
                                                    : "Not Connected"
                                            }

                                        </p>


                                        {/* Microphone */}

                                        <p
                                            className={
                                                micReady
                                                    ? "text-green-600"
                                                    : "text-red-600"
                                            }
                                        >

                                            🎤 Microphone{" "}

                                            {
                                                micReady
                                                    ? "Connected"
                                                    : "Not Connected"
                                            }

                                        </p>


                                        {/* Internet */}

                                        <p
                                            className={
                                                internetReady
                                                    ? "text-green-600"
                                                    : "text-red-600"
                                            }
                                        >

                                            🌐 Internet{" "}

                                            {
                                                internetReady
                                                    ? "Connected"
                                                    : "Disconnected"
                                            }

                                        </p>

                                    </div>

                                </div>

                            </div>

                        </div>


                        {/* ============================
                            Important Notice
                        ============================ */}

                        <div className="bg-yellow-50 border border-yellow-200 rounded-2xl p-5 mt-6">

                            <p className="font-bold text-yellow-800">

                                ⚠️ Interview Notice

                            </p>

                            <p className="text-yellow-700 mt-2">

                                This interview attempt has been
                                recorded as completed. You cannot
                                restart or attempt this interview
                                again.

                            </p>

                        </div>


                        {/* ============================
                            Back Button
                        ============================ */}

                        <div className="flex justify-end mt-6">

                            <button
                                onClick={() =>
                                    navigate(
                                        "/my-interviews"
                                    )
                                }
                                className="bg-blue-600 hover:bg-blue-700 text-white px-7 py-3 rounded-xl font-bold transition"
                            >

                                ← Back to My Interviews

                            </button>

                        </div>

                    </div>

                </main>

            </div>

        </div>

    );

}

export default InterviewRoom;