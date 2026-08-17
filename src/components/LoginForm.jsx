import { useState } from "react";
import { Mail, Lock, Eye, EyeOff, AlertCircle, X } from "lucide-react";
import { Link, useNavigate } from "react-router-dom";
import { jwtDecode } from "jwt-decode";
import api from "../services/api";

function LoginForm() {

    const [showPassword, setShowPassword] = useState(false);

    const navigate = useNavigate();

    const [formData, setFormData] = useState({
        email: "",
        password: "",
    });

    const [loading, setLoading] = useState(false);

    // Forgot Password Loading
    const [forgotLoading, setForgotLoading] = useState(false);

    // Google Login Notification
    const [googleUnavailable, setGoogleUnavailable] = useState(false);


    // ============================
    // Input Change
    // ============================

    const handleChange = (e) => {

        setFormData({
            ...formData,
            [e.target.name]: e.target.value,
        });

    };


    // ============================
    // Login
    // ============================

    const handleLogin = async () => {

        try {

            setLoading(true);

            const response = await api.post(
                "/api/login",
                {
                    email: formData.email,
                    password: formData.password,
                }
            );

            const token = response.data;

            localStorage.setItem(
                "token",
                token
            );

            const decoded = jwtDecode(token);

            const role = decoded.role;

            localStorage.setItem(
                "role",
                role
            );


            if (role === "ADMIN") {

                navigate("/admin");

            } else if (role === "RECRUITER") {

                navigate("/recruiter");

            } else {

                navigate("/candidate");

            }


        } catch (error) {

            console.log(error);
            console.log(error.response);
            console.log(error.message);


            if (error.response) {

                alert(
                    error.response.data?.message ||
                    error.response.data ||
                    "Login failed"
                );

            } else {

                alert(
                    "Something went wrong"
                );

            }

        } finally {

            setLoading(false);

        }

    };


    // ============================
    // Forgot Password
    // ============================

    const handleForgotPassword = async () => {

        const email = window.prompt(
            "Enter your registered email:"
        );


        if (!email) {

            return;

        }


        try {

            setForgotLoading(true);


            const response = await api.post(
                `/api/password/forgot?email=${encodeURIComponent(
                    email
                )}`
            );


            alert(
                response.data
            );


        } catch (error) {

            console.log(error);


            alert(
                error.response?.data ||
                "Failed to send reset link."
            );


        } finally {

            setForgotLoading(false);

        }

    };


    // ============================
    // Google Login
    // ============================

    const handleGoogleLogin = () => {

        setGoogleUnavailable(true);

    };


    return (

        <div className="relative z-10 w-full max-w-[460px]">


            {/* ============================
                BACKGROUND DECORATION
            ============================ */}

            <div className="absolute -top-16 -right-16 w-52 h-52 rounded-full bg-blue-100 blur-3xl opacity-70">
            </div>


            <div className="absolute bottom-0 -left-10 w-40 h-40 rounded-full bg-sky-100 blur-3xl opacity-60">
            </div>


            <div className="absolute top-10 right-8 grid grid-cols-4 gap-2 opacity-30">

                {Array.from({ length: 16 }).map((_, i) => (

                    <div
                        key={i}
                        className="w-2 h-2 rounded-full bg-blue-300"
                    />

                ))}

            </div>


            <div className="absolute top-1/2 right-0 w-24 h-24 border-2 border-blue-200 rounded-full opacity-40">
            </div>


            {/* ============================
                CARD
            ============================ */}

            <div className="relative w-full bg-white rounded-[32px] shadow-[0_25px_60px_rgba(37,99,235,0.12)] border border-blue-100 px-8 py-6">


                {/* ============================
                    FORGOT PASSWORD LOADING
                ============================ */}

                {forgotLoading && (

                    <div className="absolute inset-0 z-50 flex items-center justify-center bg-white/80 backdrop-blur-sm rounded-[32px]">

                        <div className="flex flex-col items-center">

                            <div className="w-12 h-12 border-4 border-blue-200 border-t-blue-600 rounded-full animate-spin">
                            </div>

                            <p className="mt-4 text-lg font-semibold text-slate-800">

                                Sending reset link...

                            </p>

                            <p className="mt-1 text-sm text-slate-500">

                                Please wait a moment

                            </p>

                        </div>

                    </div>

                )}


                {/* ============================
                    GOOGLE UNAVAILABLE MODAL
                ============================ */}

                {googleUnavailable && (

                    <div className="absolute inset-0 z-50 flex items-center justify-center bg-slate-900/40 backdrop-blur-sm rounded-[32px] p-6">

                        <div className="relative w-full bg-white rounded-2xl shadow-2xl p-6 text-center">

                            {/* Close Button */}

                            <button
                                type="button"
                                onClick={() =>
                                    setGoogleUnavailable(false)
                                }
                                className="absolute top-3 right-3 text-slate-400 hover:text-slate-700 transition"
                            >

                                <X size={20} />

                            </button>


                            {/* Icon */}

                            <div className="mx-auto w-12 h-12 rounded-full bg-amber-50 flex items-center justify-center">

                                <AlertCircle
                                    size={26}
                                    className="text-amber-500"
                                />

                            </div>


                            {/* Heading */}

                            <h3 className="mt-4 text-xl font-bold text-slate-900">

                                Google Sign-In Temporarily Unavailable

                            </h3>


                            {/* Message */}

                            <p className="mt-3 text-sm leading-6 text-slate-500">

                                We're currently unable to complete Google
                                Sign-In. Please use your email and password
                                to continue.

                            </p>


                            {/* Signup Button */}

                            <Link
                                to="/signup"
                                onClick={() =>
                                    setGoogleUnavailable(false)
                                }
                                className="block w-full mt-5 h-11 rounded-xl bg-blue-600 hover:bg-blue-700 transition text-white font-semibold flex items-center justify-center"
                            >

                                Create an Account

                            </Link>


                            {/* Close */}

                            <button
                                type="button"
                                onClick={() =>
                                    setGoogleUnavailable(false)
                                }
                                className="mt-3 text-sm text-slate-500 hover:text-blue-600 transition"
                            >

                                Continue with Email & Password

                            </button>

                        </div>

                    </div>

                )}


                {/* ============================
                    HEADING
                ============================ */}

                <h2 className="text-4xl font-black text-center text-slate-900">

                    Welcome Back

                </h2>


                <p className="text-center text-slate-500 mt-2">

                    Login to continue your account

                </p>


                {/* ============================
                    EMAIL
                ============================ */}

                <div className="mt-6">

                    <label className="font-semibold text-slate-700">

                        Email

                    </label>


                    <div className="relative mt-2">

                        <Mail
                            className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400"
                            size={20}
                        />


                        <input
                            type="email"
                            name="email"
                            value={formData.email}
                            onChange={handleChange}
                            placeholder="Enter your email"
                            className="w-full h-12 rounded-xl border border-slate-300 pl-12 pr-4 outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-100 transition"
                        />

                    </div>

                </div>


                {/* ============================
                    PASSWORD
                ============================ */}

                <div className="mt-5">

                    <label className="font-semibold text-slate-700">

                        Password

                    </label>


                    <div className="relative mt-2">

                        <Lock
                            className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400"
                            size={20}
                        />


                        <input
                            type={
                                showPassword
                                    ? "text"
                                    : "password"
                            }
                            name="password"
                            value={formData.password}
                            onChange={handleChange}
                            placeholder="Enter your password"
                            className="w-full h-12 rounded-xl border border-slate-300 pl-12 pr-12 outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-100 transition"
                        />


                        <button
                            type="button"
                            onClick={() =>
                                setShowPassword(
                                    !showPassword
                                )
                            }
                            className="absolute right-4 top-1/2 -translate-y-1/2 text-slate-500"
                        >

                            {showPassword
                                ? <EyeOff size={20} />
                                : <Eye size={20} />
                            }

                        </button>

                    </div>

                </div>


                {/* ============================
                    REMEMBER / FORGOT
                ============================ */}

                <div className="flex justify-between items-center mt-5">

                    <label className="flex items-center gap-2 cursor-pointer">

                        <input
                            type="checkbox"
                            className="w-4 h-4 accent-blue-600"
                        />

                        <span className="text-sm text-slate-600">

                            Remember me

                        </span>

                    </label>


                    <button
                        type="button"
                        onClick={handleForgotPassword}
                        disabled={forgotLoading}
                        className="text-sm text-blue-600 hover:text-blue-700 hover:underline transition disabled:opacity-60 disabled:cursor-not-allowed"
                    >

                        Forgot Password?

                    </button>

                </div>


                {/* ============================
                    LOGIN BUTTON
                ============================ */}

                <button
                    onClick={handleLogin}
                    disabled={loading}
                    className="w-full h-12 mt-6 rounded-xl bg-blue-600 hover:bg-blue-700 transition text-white font-semibold text-lg disabled:opacity-70"
                >

                    {loading
                        ? "Logging in..."
                        : "Login"
                    }

                </button>


                {/* ============================
                    DIVIDER
                ============================ */}

                <div className="flex items-center my-5">

                    <div className="flex-1 h-px bg-slate-200">
                    </div>


                    <span className="mx-4 text-slate-400 text-sm">

                        OR

                    </span>


                    <div className="flex-1 h-px bg-slate-200">
                    </div>

                </div>


                {/* ============================
                    GOOGLE
                ============================ */}

                <button
                    type="button"
                    onClick={handleGoogleLogin}
                    className="w-full h-12 rounded-xl border border-slate-300 bg-white hover:bg-slate-50 transition flex items-center justify-center gap-3 font-medium"
                >

                    <img
                        src="https://www.svgrepo.com/show/475656/google-color.svg"
                        alt="Google"
                        className="w-5 h-5"
                    />

                    Continue with Google

                </button>


                {/* ============================
                    CANDIDATE SIGNUP
                ============================ */}

                <p className="text-center mt-5 text-slate-600">

                    Don't have an account?


                    <Link
                        to="/signup"
                        className="ml-2 text-blue-600 font-semibold hover:underline"
                    >

                        Signup

                    </Link>

                </p>


                {/* ============================
                    RECRUITER SIGNUP
                ============================ */}

                <div className="mt-4 pt-4 border-t border-slate-200 text-center">

                    <p className="text-sm text-slate-500">

                        Are you a recruiter?

                    </p>


                    <Link
                        to="/recruiter-signup"
                        className="inline-block mt-1 text-blue-600 font-semibold hover:underline"
                    >

                        Want to be a Recruiter? Join TalentSync →

                    </Link>

                </div>


            </div>

        </div>

    );

}

export default LoginForm;