import { useEffect, useState } from "react";
import RecruiterLayout from "../components/RecruiterLayout";
import StatCard from "../components/StatCard";
import api from "../services/api";

function RecruiterDashboard() {

    const [dashboard, setDashboard] = useState({
        jobsPosted: 0,
        applicants: 0,
        activeJobs: 0,
    });

    const [jobs, setJobs] = useState([]);

    useEffect(() => {

        const fetchDashboard = async () => {

            try {

                const token = localStorage.getItem("token");

                const response = await api.get(
                    "/api/dashboard/recruiter",
                    {
                        headers: {
                            Authorization: `Bearer ${token}`,
                        },
                    }
                );

                setDashboard(response.data);

            } catch (error) {

                console.log(error);

            }

        };

        const fetchRecentJobs = async () => {

            try {

                const token = localStorage.getItem("token");

                const response = await api.get(
                    "/api/jobs/my",
                    {
                        headers: {
                            Authorization: `Bearer ${token}`,
                        },
                    }
                );

                setJobs(response.data);

            } catch (error) {

                console.log(error);

            }

        };

        fetchDashboard();
        fetchRecentJobs();

    }, []);

    return (

        <RecruiterLayout>

            <div className="mb-8">

                <h1 className="text-4xl font-bold text-slate-800">
                    Welcome, Recruiter 👋
                </h1>

                <p className="text-slate-500 mt-2">
                    Manage your jobs and track applicants from one place.
                </p>

            </div>

            <div className="grid grid-cols-3 gap-6">

                <StatCard
                    title="Jobs Posted"
                    value={dashboard.jobsPosted}
                    color="text-blue-600"
                />

                <StatCard
                    title="Applicants"
                    value={dashboard.applicants}
                    color="text-green-600"
                />

                <StatCard
                    title="Active Jobs"
                    value={dashboard.activeJobs}
                    color="text-yellow-500"
                />

            </div>

            <div className="bg-white rounded-2xl border border-slate-200 shadow-sm mt-8">

                <div className="px-6 py-5 border-b">

                    <h2 className="text-2xl font-bold">
                        Recent Jobs
                    </h2>

                </div>

                <div className="divide-y">

                    {jobs.length === 0 ? (

                        <div className="p-6 text-slate-500">
                            No jobs posted yet.
                        </div>

                    ) : (

                        jobs.slice(0, 5).map((job) => (

                            <div
                                key={job.id}
                                className="p-6 flex justify-between items-center"
                            >

                                <div>

                                    <h3 className="text-xl font-semibold">
                                        {job.title}
                                    </h3>

                                    <p className="text-slate-500">
                                        {job.company}
                                    </p>

                                </div>

                                <span className="text-blue-600 font-semibold">
                                    ₹ {job.salary}
                                </span>

                            </div>

                        ))

                    )}

                </div>

            </div>

        </RecruiterLayout>

    );

}

export default RecruiterDashboard;