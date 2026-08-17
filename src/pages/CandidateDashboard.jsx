import { useEffect, useState } from "react";
import DashboardLayout from "../components/DashboardLayout";
import StatCard from "../components/StatCard";
import RecentApplications from "../components/RecentApplications";
import api from "../services/api";

function CandidateDashboard() {

    const [dashboard, setDashboard] = useState({
        applications: 0,
        pending: 0,
        shortlisted: 0,
        rejected: 0,
    });

    const [user, setUser] = useState({});

    useEffect(() => {

        const fetchDashboard = async () => {

            try {

                const token = localStorage.getItem("token");

                const response = await api.get("/api/dashboard/candidate", {
                    headers: {
                        Authorization: `Bearer ${token}`,
                    },
                });

                setDashboard(response.data);

            } catch (error) {

                console.log(error);

            }

        };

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

        fetchDashboard();
        fetchProfile();

    }, []);

    return (

        <DashboardLayout>

            {/* Heading */}

            <div className="mb-8">

                <h1 className="text-4xl font-bold text-slate-800">

                    Welcome, {user.name} 👋

                </h1>

                <p className="text-slate-500 mt-2">

                    Here's an overview of your applications and interview progress.

                </p>

            </div>

            {/* Stats */}

            <div className="grid grid-cols-4 gap-6">

                <StatCard
                    title="Applications"
                    value={dashboard.applications}
                    color="text-blue-600"
                />

                <StatCard
                    title="Pending"
                    value={dashboard.pending}
                    color="text-yellow-500"
                />

                <StatCard
                    title="Shortlisted"
                    value={dashboard.shortlisted}
                    color="text-green-600"
                />

                <StatCard
                    title="Rejected"
                    value={dashboard.rejected}
                    color="text-red-500"
                />

            </div>

            {/* Recent Applications */}

            <RecentApplications />

        </DashboardLayout>

    );

}

export default CandidateDashboard;