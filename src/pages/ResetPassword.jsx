import { useState } from "react";
import { useSearchParams, useNavigate } from "react-router-dom";
import api from "../services/api";

function ResetPassword() {

    const [searchParams] = useSearchParams();

    const navigate = useNavigate();

    const token = searchParams.get("token");

    const [password, setPassword] = useState("");
    const [confirmPassword, setConfirmPassword] = useState("");

    const [loading, setLoading] = useState(false);


    const handleReset = async () => {

        if (!password || !confirmPassword) {

            alert("Please enter both passwords.");

            return;
        }


        if (password !== confirmPassword) {

            alert("Passwords do not match.");

            return;
        }


        if (password.length < 4) {

            alert("Password must be at least 4 characters.");

            return;
        }


        try {

            setLoading(true);


            const response = await api.post(
                `/api/password/reset?token=${encodeURIComponent(token)}&newPassword=${encodeURIComponent(password)}`
            );


            alert(response.data);

            navigate("/login");


        } catch (error) {

            console.log(error);

            alert(
                error.response?.data ||
                "Failed to reset password."
            );

        } finally {

            setLoading(false);

        }

    };


    return (

        <div className="min-h-screen bg-slate-100 flex items-center justify-center p-6">

            <div className="w-full max-w-md bg-white rounded-3xl shadow-xl border border-slate-200 p-8">

                <div className="text-center mb-8">

                    <div className="text-5xl mb-4">
                        🔐
                    </div>

                    <h1 className="text-3xl font-bold text-slate-800">
                        Reset Password
                    </h1>

                    <p className="text-slate-500 mt-2">
                        Create a new password for your TalentSync account.
                    </p>

                </div>


                <div className="space-y-5">

                    <div>

                        <label className="font-semibold text-slate-700">
                            New Password
                        </label>

                        <input
                            type="password"
                            value={password}
                            onChange={(e) =>
                                setPassword(e.target.value)
                            }
                            placeholder="Enter new password"
                            className="w-full mt-2 h-12 rounded-xl border border-slate-300 px-4 outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
                        />

                    </div>


                    <div>

                        <label className="font-semibold text-slate-700">
                            Confirm Password
                        </label>

                        <input
                            type="password"
                            value={confirmPassword}
                            onChange={(e) =>
                                setConfirmPassword(e.target.value)
                            }
                            placeholder="Confirm new password"
                            className="w-full mt-2 h-12 rounded-xl border border-slate-300 px-4 outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
                        />

                    </div>


                    <button
                        onClick={handleReset}
                        disabled={loading || !token}
                        className="w-full h-12 rounded-xl bg-blue-600 hover:bg-blue-700 text-white font-semibold text-lg transition disabled:opacity-50"
                    >

                        {loading
                            ? "Resetting..."
                            : "Reset Password"
                        }

                    </button>

                </div>

            </div>

        </div>

    );
}

export default ResetPassword;