import { useState } from "react";
import { User, Mail, Lock, Eye, EyeOff } from "lucide-react";
import { Link, useNavigate } from "react-router-dom";
import api from "../services/api";

function SignupForm() {

    const [showPassword, setShowPassword] = useState(false);
    const [showConfirmPassword, setShowConfirmPassword] = useState(false);

    const navigate = useNavigate();

    const [formData, setFormData] = useState({
        name: "",
        email: "",
        password: "",
        confirmPassword: "",
    });

    const [loading, setLoading] = useState(false);

    const handleChange = (e) => {

        setFormData({
            ...formData,
            [e.target.name]: e.target.value,
        });

    };


    const handleSignup = async () => {

        console.log("Button Clicked");

        if (formData.password !== formData.confirmPassword) {

            alert("Passwords do not match");

            return;
        }

        try {

            setLoading(true);

            await api.post("/api/signup", {

                name: formData.name,

                email: formData.email,

                password: formData.password,

            });

            alert("Account Created Successfully ✅");

            navigate("/login");

        } catch (error) {

            if (error.response) {

                alert(error.response.data);

            } else {

                alert("Something went wrong");

            }

        } finally {

            setLoading(false);

        }

    };


    return (

        <div className="relative z-10">

            {/* Background */}

            <div className="absolute -top-16 -right-16 w-52 h-52 rounded-full bg-blue-100 blur-3xl opacity-70">
            </div>

            <div className="absolute bottom-0 -left-10 w-40 h-40 rounded-full bg-sky-100 blur-3xl opacity-60">
            </div>


            {/* Card */}

            <div className="relative w-[430px] bg-white rounded-[30px] shadow-[0_25px_60px_rgba(37,99,235,0.12)] border border-blue-100 px-10 py-8">


                <h2 className="text-4xl font-black text-center text-slate-900">

                    Create Account

                </h2>


                <p className="text-center text-slate-500 mt-3">

                    Create your TalentSync account

                </p>


                {/* Full Name */}

                <div className="mt-8">

                    <label className="font-semibold text-slate-700">

                        Full Name

                    </label>

                    <div className="relative mt-2">

                        <User
                            className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400"
                            size={20}
                        />

                        <input
                            type="text"
                            name="name"
                            value={formData.name}
                            onChange={handleChange}
                            placeholder="Enter your full name"
                            className="w-full h-12 rounded-xl border border-slate-300 pl-12 pr-4 outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-100 transition"
                        />

                    </div>

                </div>


                {/* Email */}

                <div className="mt-5">

                    <label className="font-semibold text-slate-700">

                        Email

                    </label>

                    <div className="relative mt-2">

                        <Mail
                            className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400"
                            size={20}
                        />

                        <input
                            name="email"
                            value={formData.email}
                            onChange={handleChange}
                            placeholder="Enter your E-mail"
                            className="w-full h-12 rounded-xl border border-slate-300 pl-12 pr-4 outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-100 transition"
                        />

                    </div>

                </div>


                {/* Password */}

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
                            type={showPassword ? "text" : "password"}
                            name="password"
                            value={formData.password}
                            onChange={handleChange}
                            placeholder="Enter your password"
                            className="w-full h-12 rounded-xl border border-slate-300 pl-12 pr-12 outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-100 transition"
                        />

                        <button
                            type="button"
                            onClick={() =>
                                setShowPassword(!showPassword)
                            }
                            className="absolute right-4 top-1/2 -translate-y-1/2"
                        >

                            {showPassword
                                ? <EyeOff size={20} />
                                : <Eye size={20} />
                            }

                        </button>

                    </div>

                </div>


                {/* Confirm Password */}

                <div className="mt-5">

                    <label className="font-semibold text-slate-700">

                        Confirm Password

                    </label>

                    <div className="relative mt-2">

                        <Lock
                            className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400"
                            size={20}
                        />

                        <input
                            type={
                                showConfirmPassword
                                    ? "text"
                                    : "password"
                            }
                            name="confirmPassword"
                            value={formData.confirmPassword}
                            onChange={handleChange}
                            placeholder="Enter your confirm password"
                            className="w-full h-12 rounded-xl border border-slate-300 pl-12 pr-12 outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-100 transition"
                        />

                        <button
                            type="button"
                            onClick={() =>
                                setShowConfirmPassword(
                                    !showConfirmPassword
                                )
                            }
                            className="absolute right-4 top-1/2 -translate-y-1/2"
                        >

                            {showConfirmPassword
                                ? <EyeOff size={20} />
                                : <Eye size={20} />
                            }

                        </button>

                    </div>

                </div>


                {/* Create Account */}

                <button
                    onClick={handleSignup}
                    disabled={loading}
                    className="w-full h-12 mt-8 rounded-xl bg-blue-600 hover:bg-blue-700 transition text-white font-semibold text-lg disabled:opacity-70"
                >

                    {loading
                        ? "Creating Account..."
                        : "Create Account"
                    }

                </button>


                {/* Divider */}

                <div className="flex items-center my-7">

                    <div className="flex-1 h-px bg-slate-200">
                    </div>

                    <span className="mx-4 text-slate-400 text-sm">
                        OR
                    </span>

                    <div className="flex-1 h-px bg-slate-200">
                    </div>

                </div>


                {/* Google */}

                <button
                    className="w-full h-12 rounded-xl border border-slate-300 bg-white hover:bg-slate-50 transition flex items-center justify-center gap-3 font-medium"
                >

                    <img
                        src="https://www.svgrepo.com/show/475656/google-color.svg"
                        alt="Google"
                        className="w-5 h-5"
                    />

                    Continue with Google

                </button>


                {/* Login */}

                <p className="text-center mt-7 text-slate-600">

                    Already have an account?

                    <Link
                        to="/login"
                        className="ml-2 text-blue-600 font-semibold hover:underline"
                    >
                        Login
                    </Link>

                </p>


            </div>

        </div>

    );

}

export default SignupForm;