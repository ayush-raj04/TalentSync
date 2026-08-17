import { useState } from "react";
import {
    Building2,
    User,
    Mail,
    Phone,
    Globe,
    MapPin,
    Briefcase,
    Lock,
    Eye,
    EyeOff,
} from "lucide-react";

import { Link, useNavigate } from "react-router-dom";

import api from "../services/api";


function RecruiterSignupForm() {

    const navigate = useNavigate();

    const [showPassword, setShowPassword] = useState(false);

    const [showConfirmPassword, setShowConfirmPassword] =
        useState(false);

    const [loading, setLoading] = useState(false);


    const [formData, setFormData] = useState({

        // Company
        companyName: "",
        officialEmail: "",
        companyWebsite: "",
        industry: "",
        companySize: "",
        companyLocation: "",
        companyDescription: "",

        // Recruiter
        recruiterName: "",
        designation: "",
        phone: "",
        linkedinUrl: "",

        // Verification
        registrationNumber: "",

        // Security
        password: "",
        confirmPassword: "",

    });


    const handleChange = (e) => {

        setFormData({
            ...formData,
            [e.target.name]: e.target.value,
        });

    };


    const handleSignup = async () => {

        // ============================
        // Basic Validation
        // ============================

        if (
            !formData.companyName ||
            !formData.officialEmail ||
            !formData.recruiterName ||
            !formData.designation ||
            !formData.phone ||
            !formData.password ||
            !formData.confirmPassword
        ) {

            alert(
                "Please fill all required fields."
            );

            return;
        }


        if (
            formData.password !==
            formData.confirmPassword
        ) {

            alert(
                "Passwords do not match."
            );

            return;
        }


        try {

            setLoading(true);


            // Backend will be connected
            // after RecruiterProfile API is ready.

           await api.post(
    "/api/recruiter/signup",
    {
        companyName: formData.companyName,
        officialEmail: formData.officialEmail,
        companyWebsite: formData.companyWebsite,
        industry: formData.industry,
        companySize: formData.companySize,
        companyLocation: formData.companyLocation,
        companyDescription: formData.companyDescription,

        // Backend entity ke exact field names
        recruiterFullName: formData.recruiterName,
        designation: formData.designation,
        phone: formData.phone,
        linkedin: formData.linkedinUrl,

        registrationNumber: formData.registrationNumber,
        password: formData.password,
    }
);

            alert(
                "Recruiter application submitted successfully ✅\n\nYour account is now waiting for TalentSync Admin approval."
            );


            navigate("/login");


        } catch (error) {

            console.log(error);

            if (error.response) {

                alert(
                    error.response.data?.message ||
                    error.response.data ||
                    "Unable to submit recruiter application."
                );

            } else {

                alert(
                    "Something went wrong."
                );

            }

        } finally {

            setLoading(false);

        }

    };


    return (

        <div className="relative z-10 w-full max-w-[560px]">


            {/* ============================
                Card
            ============================ */}

            <div className="bg-white rounded-[30px] shadow-[0_25px_60px_rgba(37,99,235,0.12)] border border-blue-100 px-8 py-8">


                {/* Heading */}

                <div className="text-center">

                    <div className="w-14 h-14 mx-auto rounded-2xl bg-blue-100 flex items-center justify-center text-blue-600">

                        <Building2 size={28} />

                    </div>

                    <h2 className="text-3xl font-black text-slate-900 mt-4">

                        Join TalentSync

                    </h2>

                    <p className="text-slate-500 mt-2">

                        Register your company as a recruiter

                    </p>

                </div>


                {/* ============================
                    Company Information
                ============================ */}

                <div className="mt-8">

                    <h3 className="text-lg font-bold text-slate-800 mb-4">

                        🏢 Company Information

                    </h3>


                    {/* Company Name */}

                    <div className="mb-4">

                        <label className="text-sm font-semibold text-slate-700">

                            Company Full Name *

                        </label>

                        <div className="relative mt-2">

                            <Building2
                                size={19}
                                className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400"
                            />

                            <input
                                name="companyName"
                                value={formData.companyName}
                                onChange={handleChange}
                                placeholder="Enter company full name"
                                className="w-full h-12 rounded-xl border border-slate-300 pl-12 pr-4 outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
                            />

                        </div>

                    </div>


                    {/* Official Email */}

                    <div className="mb-4">

                        <label className="text-sm font-semibold text-slate-700">

                            Official Work Email *

                        </label>

                        <div className="relative mt-2">

                            <Mail
                                size={19}
                                className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400"
                            />

                            <input
                                type="email"
                                name="officialEmail"
                                value={formData.officialEmail}
                                onChange={handleChange}
                                placeholder="hr@company.com"
                                className="w-full h-12 rounded-xl border border-slate-300 pl-12 pr-4 outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
                            />

                        </div>

                    </div>


                    {/* Website */}

                    <div className="mb-4">

                        <label className="text-sm font-semibold text-slate-700">

                            Company Website

                        </label>

                        <div className="relative mt-2">

                            <Globe
                                size={19}
                                className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400"
                            />

                            <input
                                name="companyWebsite"
                                value={formData.companyWebsite}
                                onChange={handleChange}
                                placeholder="https://company.com"
                                className="w-full h-12 rounded-xl border border-slate-300 pl-12 pr-4 outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
                            />

                        </div>

                    </div>


                    {/* Industry + Size */}

                    <div className="grid grid-cols-2 gap-4 mb-4">

                        <div>

                            <label className="text-sm font-semibold text-slate-700">

                                Industry

                            </label>

                            <select
                                name="industry"
                                value={formData.industry}
                                onChange={handleChange}
                                className="w-full h-12 mt-2 rounded-xl border border-slate-300 px-4 outline-none focus:border-blue-500"
                            >

                                <option value="">
                                    Select industry
                                </option>

                                <option>
                                    Information Technology
                                </option>

                                <option>
                                    Finance
                                </option>

                                <option>
                                    Healthcare
                                </option>

                                <option>
                                    Education
                                </option>

                                <option>
                                    Manufacturing
                                </option>

                                <option>
                                    Retail
                                </option>

                                <option>
                                    Other
                                </option>

                            </select>

                        </div>


                        <div>

                            <label className="text-sm font-semibold text-slate-700">

                                Company Size

                            </label>

                            <select
                                name="companySize"
                                value={formData.companySize}
                                onChange={handleChange}
                                className="w-full h-12 mt-2 rounded-xl border border-slate-300 px-4 outline-none focus:border-blue-500"
                            >

                                <option value="">
                                    Select size
                                </option>

                                <option>
                                    1-10
                                </option>

                                <option>
                                    11-50
                                </option>

                                <option>
                                    51-200
                                </option>

                                <option>
                                    201-500
                                </option>

                                <option>
                                    501-1000
                                </option>

                                <option>
                                    1000+
                                </option>

                            </select>

                        </div>

                    </div>


                    {/* Location */}

                    <div className="mb-4">

                        <label className="text-sm font-semibold text-slate-700">

                            Company Location

                        </label>

                        <div className="relative mt-2">

                            <MapPin
                                size={19}
                                className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400"
                            />

                            <input
                                name="companyLocation"
                                value={formData.companyLocation}
                                onChange={handleChange}
                                placeholder="City, State, Country"
                                className="w-full h-12 rounded-xl border border-slate-300 pl-12 pr-4 outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
                            />

                        </div>

                    </div>


                    {/* Description */}

                    <div>

                        <label className="text-sm font-semibold text-slate-700">

                            Company Description

                        </label>

                        <textarea
                            name="companyDescription"
                            value={formData.companyDescription}
                            onChange={handleChange}
                            placeholder="Tell us briefly about your company"
                            rows="3"
                            className="w-full mt-2 rounded-xl border border-slate-300 p-4 outline-none resize-none focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
                        />

                    </div>

                </div>


                {/* ============================
                    Recruiter Information
                ============================ */}

                <div className="mt-8 pt-6 border-t border-slate-200">

                    <h3 className="text-lg font-bold text-slate-800 mb-4">

                        👤 Recruiter Information

                    </h3>


                    {/* Recruiter Name */}

                    <div className="mb-4">

                        <label className="text-sm font-semibold text-slate-700">

                            Recruiter Full Name *

                        </label>

                        <div className="relative mt-2">

                            <User
                                size={19}
                                className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400"
                            />

                            <input
                                name="recruiterName"
                                value={formData.recruiterName}
                                onChange={handleChange}
                                placeholder="Enter recruiter name"
                                className="w-full h-12 rounded-xl border border-slate-300 pl-12 pr-4 outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
                            />

                        </div>

                    </div>


                    {/* Designation */}

                    <div className="mb-4">

                        <label className="text-sm font-semibold text-slate-700">

                            Designation *

                        </label>

                        <div className="relative mt-2">

                            <Briefcase
                                size={19}
                                className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400"
                            />

                            <input
                                name="designation"
                                value={formData.designation}
                                onChange={handleChange}
                                placeholder="HR Manager / Talent Acquisition"
                                className="w-full h-12 rounded-xl border border-slate-300 pl-12 pr-4 outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
                            />

                        </div>

                    </div>


                    {/* Phone */}

                    <div className="mb-4">

                        <label className="text-sm font-semibold text-slate-700">

                            Phone Number *

                        </label>

                        <div className="relative mt-2">

                            <Phone
                                size={19}
                                className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400"
                            />

                            <input
                                type="tel"
                                name="phone"
                                value={formData.phone}
                                onChange={handleChange}
                                placeholder="Enter phone number"
                                className="w-full h-12 rounded-xl border border-slate-300 pl-12 pr-4 outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
                            />

                        </div>

                    </div>


                    {/* LinkedIn */}

                    <div>

                        <label className="text-sm font-semibold text-slate-700">

                            LinkedIn Company / Recruiter URL

                        </label>

                        <div className="relative mt-2">

                            <input
                                name="linkedinUrl"
                                value={formData.linkedinUrl}
                                onChange={handleChange}
                                placeholder="https://linkedin.com/..."
                                className="w-full h-12 rounded-xl border border-slate-300 pl-12 pr-4 outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
                            />

                        </div>

                    </div>

                </div>


                {/* ============================
                    Verification
                ============================ */}

                <div className="mt-8 pt-6 border-t border-slate-200">

                    <h3 className="text-lg font-bold text-slate-800 mb-4">

                        🛡️ Company Verification

                    </h3>


                    <label className="text-sm font-semibold text-slate-700">

                        Company Registration Number / CIN

                    </label>

                    <input
                        name="registrationNumber"
                        value={formData.registrationNumber}
                        onChange={handleChange}
                        placeholder="Enter registration number"
                        className="w-full h-12 mt-2 rounded-xl border border-slate-300 px-4 outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
                    />

                </div>


                {/* ============================
                    Password
                ============================ */}

                <div className="mt-8 pt-6 border-t border-slate-200">

                    <h3 className="text-lg font-bold text-slate-800 mb-4">

                        🔐 Account Security

                    </h3>


                    {/* Password */}

                    <div className="mb-4">

                        <label className="text-sm font-semibold text-slate-700">

                            Password *

                        </label>

                        <div className="relative mt-2">

                            <Lock
                                size={19}
                                className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400"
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
                                placeholder="Create a password"
                                className="w-full h-12 rounded-xl border border-slate-300 pl-12 pr-12 outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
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


                    {/* Confirm Password */}

                    <div>

                        <label className="text-sm font-semibold text-slate-700">

                            Confirm Password *

                        </label>

                        <div className="relative mt-2">

                            <Lock
                                size={19}
                                className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400"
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
                                placeholder="Confirm your password"
                                className="w-full h-12 rounded-xl border border-slate-300 pl-12 pr-12 outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
                            />

                            <button
                                type="button"
                                onClick={() =>
                                    setShowConfirmPassword(
                                        !showConfirmPassword
                                    )
                                }
                                className="absolute right-4 top-1/2 -translate-y-1/2 text-slate-500"
                            >

                                {showConfirmPassword
                                    ? <EyeOff size={20} />
                                    : <Eye size={20} />
                                }

                            </button>

                        </div>

                    </div>

                </div>


                {/* ============================
                    Approval Notice
                ============================ */}

                <div className="mt-6 bg-amber-50 border border-amber-200 rounded-xl p-4">

                    <p className="text-sm text-amber-800 leading-relaxed">

                        🛡️ <strong>Admin Verification Required:</strong>{" "}

                        Your recruiter account will be reviewed by
                        TalentSync Admin. You can access the recruiter
                        dashboard only after your application is approved.

                    </p>

                </div>


                {/* ============================
                    Submit
                ============================ */}

                <button
                    onClick={handleSignup}
                    disabled={loading}
                    className="w-full h-12 mt-6 rounded-xl bg-blue-600 hover:bg-blue-700 transition text-white font-semibold text-lg disabled:opacity-70"
                >

                    {loading
                        ? "Submitting Application..."
                        : "Submit Recruiter Application"
                    }

                </button>


                {/* Login */}

                <p className="text-center mt-6 text-slate-600">

                    Already have an account?

                    <Link
                        to="/login"
                        className="ml-2 text-blue-600 font-semibold hover:underline"
                    >
                        Login
                    </Link>

                </p>


                {/* Candidate Signup */}

                <p className="text-center mt-3 text-sm text-slate-500">

                    Looking for a job?

                    <Link
                        to="/signup"
                        className="ml-1 text-blue-600 font-semibold hover:underline"
                    >
                        Candidate Signup
                    </Link>

                </p>

            </div>

        </div>

    );
}

export default RecruiterSignupForm;