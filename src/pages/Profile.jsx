import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import DashboardLayout from "../components/DashboardLayout";
import api from "../services/api";

function Profile() {

    const [user, setUser] = useState({});

    const [applications, setApplications] = useState([]);

    const navigate = useNavigate();

    useEffect(() => {

        const fetchProfile = async () => {

            try {

                const token = localStorage.getItem("token");

                const response = await api.get("/api/user/profile", {
                    headers: {
                        Authorization: `Bearer ${token}`,
                    },
                });

                setUser(response.data);

            } catch (error) {

                console.log(error);

            }

        };

        const fetchApplications = async () => {

            try {

                const token = localStorage.getItem("token");

                const response = await api.get("/api/applications/my", {
                    headers: {
                        Authorization: `Bearer ${token}`,
                    },
                });

                setApplications(response.data);

            } catch (error) {

                console.log(error);

            }

        };

        fetchProfile();
        fetchApplications();

    }, []);

    return (

        <DashboardLayout>

    <div className="max-w-4xl mx-auto">

        {/* Header */}
        <div className="bg-white rounded-2xl border border-slate-200 shadow-sm p-8">

            <div className="flex items-center gap-6">

                <div className="w-20 h-20 rounded-full bg-blue-600 text-white flex items-center justify-center text-4xl font-bold">

                    {user.name?.charAt(0).toUpperCase()}

                </div>

                <div>

                    <h1 className="text-4xl font-bold text-slate-800">
                        My Profile
                    </h1>

                    <p className="text-slate-500 mt-1">
                        Manage your TalentSync account
                    </p>

                </div>

            </div>

        </div>

        {/* Details */}

        <div className="bg-white rounded-2xl border border-slate-200 shadow-sm p-8 mt-6 space-y-6">

            <div>

                <h3 className="text-slate-500 font-medium">
                    👤 Name
                </h3>

                <p className="text-2xl font-semibold mt-2">
                    {user.name}
                </p>

            </div>

            <hr />

            <div>

                <h3 className="text-slate-500 font-medium">
                    📧 Email
                </h3>

                <p className="text-xl mt-2">
                    {user.email}
                </p>

            </div>

            <hr />

            <div>

                <hr />

<div>

    <h3 className="text-xl font-semibold flex items-center gap-2">

        📄 Resume

    </h3>

    <p className="text-slate-500 mt-3">
        Manage your resume from the
        <span className="font-medium text-slate-700">
            {" "}My Resume{" "}
        </span>
        page.
    </p>

    <button
        onClick={() => navigate("/my-resume")}
        className="mt-5 bg-blue-600 hover:bg-blue-700 text-white px-6 py-3 rounded-xl font-semibold transition"
    >
       📄 Go to My Resume
    </button>

</div>

            </div>

            <hr />

            <div>

                <h3 className="text-slate-500 font-medium">
                    📊 Applications
                </h3>

                <p className="text-xl font-semibold mt-2">
                    {applications.length} Applications Submitted
                </p>

            </div>

            <hr />

            <div>

                <h3 className="text-slate-500 font-medium">
                    💼 Browse Jobs
                </h3>

                <p className="text-slate-500 mt-2">
                    Explore latest opportunities.
                </p>

                <button
                    onClick={() => navigate("/jobs")}
                    className="mt-4 bg-blue-600 hover:bg-blue-700 text-white px-6 py-3 rounded-xl font-semibold transition"
                >
                    Browse Jobs
                </button>

            </div>

            <hr />

            <div>

                <h3 className="text-slate-500 font-medium">
                    🛟 Help Center
                </h3>

                <p className="mt-2 text-slate-500">
                    Need help? Contact TalentSync Support.
                </p>

            </div>

        </div>

    </div>

</DashboardLayout>

    );

}

export default Profile;