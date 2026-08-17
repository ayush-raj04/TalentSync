import { useEffect, useState } from "react";
import AdminLayout from "../components/AdminLayout";
import api from "../services/api";

function AdminJobManagement() {

    const [companies, setCompanies] = useState([]);

    const [selectedCompany, setSelectedCompany] =
        useState(null);

    const [jobs, setJobs] = useState([]);

    const [loadingCompanies, setLoadingCompanies] =
        useState(true);

    const [loadingJobs, setLoadingJobs] =
        useState(false);


    // ============================
    // Fetch Companies
    // ============================

    const fetchCompanies = async () => {

        try {

            const token =
                localStorage.getItem("token");

            const response = await api.get(
                "/api/jobs/admin/companies",
                {
                    headers: {
                        Authorization:
                            `Bearer ${token}`,
                    },
                }
            );

            setCompanies(response.data);

        } catch (error) {

            console.log(error);

            alert(
                "Failed to load companies"
            );

        } finally {

            setLoadingCompanies(false);

        }
    };


    // ============================
    // Fetch Company Jobs
    // ============================

    const fetchCompanyJobs = async (
        company
    ) => {

        try {

            setLoadingJobs(true);

            setSelectedCompany(company);

            const token =
                localStorage.getItem("token");

            const response = await api.get(
                "/api/jobs/admin/company",
                {
                    params: {
                        company: company,
                    },

                    headers: {
                        Authorization:
                            `Bearer ${token}`,
                    },
                }
            );

            setJobs(response.data);

        } catch (error) {

            console.log(error);

            alert(
                "Failed to load company jobs"
            );

        } finally {

            setLoadingJobs(false);

        }
    };


    // ============================
    // Initial Load
    // ============================

    useEffect(() => {

        fetchCompanies();

    }, []);


    return (

        <AdminLayout>

            {/* ============================
                Header
            ============================ */}

            <div className="mb-8">

                <h1 className="text-4xl font-bold text-slate-800">
                    💼 Job Management
                </h1>

                <p className="text-slate-500 mt-2">
                    View and manage jobs posted by companies
                    on TalentSync.
                </p>

            </div>


            {/* ============================
                Company List
            ============================ */}

            {!selectedCompany && (

                <div className="bg-white rounded-2xl border border-slate-200 shadow-sm overflow-hidden">

                    <div className="px-7 py-6 border-b border-slate-200">

                        <h2 className="text-2xl font-bold text-slate-800">
                            Companies
                        </h2>

                        <p className="text-slate-500 mt-1">
                            Select a company to view all
                            posted jobs.
                        </p>

                    </div>


                    {loadingCompanies ? (

                        <div className="p-10 text-center text-slate-500">

                            Loading companies...

                        </div>

                    ) : companies.length === 0 ? (

                        <div className="p-10 text-center">

                            <div className="text-5xl mb-3">
                                💼
                            </div>

                            <h3 className="text-xl font-semibold text-slate-700">
                                No Jobs Posted
                            </h3>

                            <p className="text-slate-500 mt-1">
                                No companies have posted
                                jobs yet.
                            </p>

                        </div>

                    ) : (

                        <div className="divide-y divide-slate-200">

                            {companies.map(
                                (company) => (

                                    <button
                                        key={company}
                                        onClick={() =>
                                            fetchCompanyJobs(
                                                company
                                            )
                                        }
                                        className="w-full text-left px-7 py-5 flex items-center gap-5 hover:bg-blue-50 transition"
                                    >

                                        {/* Company Icon */}

                                        <div className="w-12 h-12 rounded-xl bg-blue-50 flex items-center justify-center text-2xl">
                                            🏢
                                        </div>


                                        {/* Company Name */}

                                        <div className="flex-1">

                                            <h3 className="text-xl font-bold text-slate-800">
                                                {company}
                                            </h3>

                                            <p className="text-slate-500 mt-1">
                                                View company jobs →
                                            </p>

                                        </div>


                                        {/* Arrow */}

                                        <div className="text-2xl text-blue-600">
                                            →
                                        </div>

                                    </button>

                                )
                            )}

                        </div>

                    )}

                </div>

            )}


            {/* ============================
                Company Jobs
            ============================ */}

            {selectedCompany && (

                <div>

                    {/* Back */}

                    <button
                        onClick={() => {
                            setSelectedCompany(null);
                            setJobs([]);
                        }}
                        className="mb-6 px-5 py-3 rounded-xl bg-white border border-slate-200 text-slate-700 font-semibold hover:bg-slate-50 transition"
                    >
                        ← Back to Companies
                    </button>


                    {/* Company Header */}

                    <div className="bg-white rounded-2xl border border-slate-200 shadow-sm p-7 mb-6">

                        <div className="flex items-center gap-5">

                            <div className="w-16 h-16 rounded-2xl bg-blue-50 flex items-center justify-center text-3xl">
                                🏢
                            </div>

                            <div>

                                <h2 className="text-3xl font-bold text-slate-800">
                                    {selectedCompany}
                                </h2>

                                <p className="text-slate-500 mt-1">
                                    {jobs.length} job
                                    {jobs.length !== 1
                                        ? "s"
                                        : ""}{" "}
                                    posted
                                </p>

                            </div>

                        </div>

                    </div>


                    {/* Jobs */}

                    {loadingJobs ? (

                        <div className="bg-white rounded-2xl p-10 text-center text-slate-500">
                            Loading jobs...
                        </div>

                    ) : jobs.length === 0 ? (

                        <div className="bg-white rounded-2xl border border-slate-200 p-10 text-center">

                            <div className="text-5xl mb-3">
                                📭
                            </div>

                            <h3 className="text-xl font-semibold text-slate-700">
                                No Jobs Found
                            </h3>

                        </div>

                    ) : (

                        <div className="space-y-5">

                            {jobs.map((job) => (

                                <div
                                    key={job.id}
                                    className="bg-white rounded-2xl border border-slate-200 shadow-sm p-7"
                                >

                                    {/* Job Title */}

                                    <div className="flex justify-between items-start gap-4">

                                        <div>

                                            <h3 className="text-2xl font-bold text-slate-800">
                                                {job.title}
                                            </h3>

                                            <p className="text-blue-600 font-semibold mt-1">
                                                🏢 {job.company}
                                            </p>

                                        </div>

                                        <span className="px-4 py-2 rounded-full bg-blue-50 text-blue-700 font-semibold text-sm">
                                            Job #{job.id}
                                        </span>

                                    </div>


                                    {/* Job Information */}

                                    <div className="grid md:grid-cols-2 gap-5 mt-6">

                                        <div>

                                            <p className="text-sm text-slate-500">
                                                📍 Location
                                            </p>

                                            <p className="font-semibold text-slate-700 mt-1">
                                                {job.location ||
                                                    "Not provided"}
                                            </p>

                                        </div>


                                        <div>

                                            <p className="text-sm text-slate-500">
                                                💰 Salary
                                            </p>

                                            <p className="font-semibold text-slate-700 mt-1">
                                                ₹ {job.salary}
                                            </p>

                                        </div>


                                        <div>

                                            <p className="text-sm text-slate-500">
                                                💼 Experience
                                            </p>

                                            <p className="font-semibold text-slate-700 mt-1">
                                                {job.experience} years
                                            </p>

                                        </div>


                                        <div>

                                            <p className="text-sm text-slate-500">
                                                🛠️ Skills
                                            </p>

                                            <p className="font-semibold text-slate-700 mt-1">
                                                {job.skills ||
                                                    "Not provided"}
                                            </p>

                                        </div>

                                    </div>


                                    {/* Description */}

                                    <div className="mt-6 pt-6 border-t border-slate-200">

                                        <p className="text-sm text-slate-500">
                                            Job Description
                                        </p>

                                        <p className="text-slate-700 mt-2 leading-relaxed">
                                            {job.description ||
                                                "No description provided."}
                                        </p>

                                    </div>

                                </div>

                            ))}

                        </div>

                    )}

                </div>

            )}

        </AdminLayout>

    );
}

export default AdminJobManagement;