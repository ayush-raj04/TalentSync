import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import RecruiterLayout from "../components/RecruiterLayout";
import api from "../services/api";

function MyJobs() {

    const [jobs, setJobs] = useState([]);

    const navigate = useNavigate();

    const fetchMyJobs = async () => {

        try {

            const token = localStorage.getItem("token");

            const response = await api.get("/api/jobs/my", {
                headers: {
                    Authorization: `Bearer ${token}`,
                },
            });

            setJobs(response.data);

        } catch (error) {

            console.log(error);

        }

    };

    useEffect(() => {

        fetchMyJobs();

    }, []);

    const handleDelete = async (jobId) => {

        const confirmDelete = window.confirm(
            "Are you sure you want to delete this job?"
        );

        if (!confirmDelete) return;

        try {

            const token = localStorage.getItem("token");

            await api.delete(`/api/jobs/${jobId}`, {
                headers: {
                    Authorization: `Bearer ${token}`,
                },
            });

            alert("Job Deleted Successfully ✅");

            fetchMyJobs();

        } catch (error) {

            console.log(error);

            alert("Failed to delete job.");

        }

    };

    return (

        <RecruiterLayout>

            <h1 className="text-4xl font-bold text-slate-800">
                My Jobs
            </h1>

            <p className="text-slate-500 mt-2 mb-8">
                Manage all the jobs you have posted.
            </p>

            <div className="space-y-6">

                {jobs.length === 0 ? (

                    <div className="bg-white rounded-2xl border border-slate-200 shadow-sm p-8 text-center">

                        <p className="text-slate-500">
                            No jobs posted yet.
                        </p>

                    </div>

                ) : (

                    jobs.map((job) => (

                        <div
                            key={job.id}
                            className="bg-white rounded-2xl border border-slate-200 shadow-sm p-6"
                        >

                            <div className="flex justify-between items-center">

                                <div>

                                    <h2 className="text-2xl font-bold text-slate-800">
                                        {job.title}
                                    </h2>

                                    <p className="text-slate-600 mt-2">
                                        {job.company}
                                    </p>

                                    <p className="text-slate-500">
                                        📍 {job.location}
                                    </p>

                                    <p className="text-blue-600 font-semibold mt-2">
                                        ₹ {job.salary}
                                    </p>

                                </div>

                                <div className="flex gap-3">

                                    <button
                                        onClick={() => navigate(`/applicants/${job.id}`)}
                                        className="bg-green-600 hover:bg-green-700 text-white px-5 py-2 rounded-xl font-semibold transition"
                                    >
                                        View Applicants
                                    </button>

                                    <button
                                        onClick={() => handleDelete(job.id)}
                                        className="bg-red-600 hover:bg-red-700 text-white px-5 py-2 rounded-xl font-semibold transition"
                                    >
                                        Delete
                                    </button>

                                </div>

                            </div>

                        </div>

                    ))

                )}

            </div>

        </RecruiterLayout>

    );

}

export default MyJobs;