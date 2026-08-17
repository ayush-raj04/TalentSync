import { useEffect, useState } from "react";
import DashboardLayout from "../components/DashboardLayout";
import api from "../services/api";

import {
    Search,
    MapPin,
    IndianRupee,
    BriefcaseBusiness,
    SlidersHorizontal,
    X
} from "lucide-react";


function BrowseJobs() {

    const [jobs, setJobs] = useState([]);
    const [appliedJobs, setAppliedJobs] = useState([]);

    // ============================
    // Filters
    // ============================

    const [search, setSearch] = useState("");
    const [location, setLocation] = useState("");
    const [minSalary, setMinSalary] = useState("");
    const [maxExperience, setMaxExperience] = useState("");


    // ============================
    // Fetch Jobs
    // ============================

    useEffect(() => {

        const fetchJobs = async () => {

            try {

                const token =
                    localStorage.getItem("token");

                const response = await api.get(
                    "/api/jobs",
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


        fetchJobs();
        fetchAppliedJobs();

    }, []);


    // ============================
    // Fetch Applied Jobs
    // ============================

    const fetchAppliedJobs = async () => {

        try {

            const token =
                localStorage.getItem("token");

            const response = await api.get(
                "/api/applications/my",
                {
                    headers: {
                        Authorization: `Bearer ${token}`,
                    },
                }
            );

            const appliedJobIds =
                response.data.map(
                    (application) =>
                        application.job.id
                );

            setAppliedJobs(appliedJobIds);

        } catch (error) {

            console.log(error);

        }

    };


    // ============================
    // Apply Job
    // ============================

    const handleApply = async (jobId) => {

        try {

            const token =
                localStorage.getItem("token");

            await api.post(
                "/api/applications/apply",
                {
                    jobId: jobId,
                },
                {
                    headers: {
                        Authorization:
                            `Bearer ${token}`,
                    },
                }
            );

            alert(
                "Application Submitted Successfully ✅"
            );

            setAppliedJobs(
                (prev) => [
                    ...prev,
                    jobId
                ]
            );

        } catch (error) {

            if (error.response) {

                alert(
                    error.response.data?.message ||
                    error.response.data ||
                    "Application failed"
                );

            } else {

                alert(
                    "Something went wrong"
                );

            }

        }

    };


    // ============================
    // Filter Jobs
    // ============================

    const filteredJobs = jobs.filter(
        (job) => {

            const searchText =
                search.toLowerCase().trim();

            const matchesSearch =
                !searchText ||
                job.title
                    ?.toLowerCase()
                    .includes(searchText) ||
                job.company
                    ?.toLowerCase()
                    .includes(searchText) ||
                job.skills
                    ?.toLowerCase()
                    .includes(searchText);


            const locationText =
                location.toLowerCase().trim();

            const matchesLocation =
                !locationText ||
                job.location
                    ?.toLowerCase()
                    .includes(locationText);


            const matchesSalary =
                !minSalary ||
                Number(job.salary) >=
                Number(minSalary);


            const matchesExperience =
                !maxExperience ||
                Number(job.experience) <=
                Number(maxExperience);


            return (
                matchesSearch &&
                matchesLocation &&
                matchesSalary &&
                matchesExperience
            );

        }
    );


    // ============================
    // Clear Filters
    // ============================

    const clearFilters = () => {

        setSearch("");
        setLocation("");
        setMinSalary("");
        setMaxExperience("");

    };


    const hasFilters =
        search ||
        location ||
        minSalary ||
        maxExperience;


    return (

        <DashboardLayout>

            {/* ============================
                Header
            ============================ */}

            <div className="mb-8">

                <h1 className="text-4xl font-bold text-slate-800">

                    Browse Jobs

                </h1>

                <p className="text-slate-500 mt-2">

                    Find your dream job and apply instantly.

                </p>

            </div>


            {/* ============================
                Search & Filters
            ============================ */}

            <div className="bg-white rounded-2xl border border-slate-200 shadow-sm p-6 mb-8">

                <div className="flex items-center gap-2 mb-5">

                    <SlidersHorizontal
                        size={21}
                        className="text-blue-600"
                    />

                    <h2 className="text-xl font-bold text-slate-800">

                        Search & Filters

                    </h2>

                </div>


                {/* Search */}

                <div className="relative">

                    <Search
                        size={20}
                        className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400"
                    />

                    <input
                        type="text"
                        value={search}
                        onChange={(e) =>
                            setSearch(e.target.value)
                        }
                        placeholder="Search job title, company or skills..."
                        className="w-full h-12 rounded-xl border border-slate-300 pl-12 pr-4 outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
                    />

                </div>


                {/* Filters */}

                <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mt-4">


                    {/* Location */}

                    <div className="relative">

                        <MapPin
                            size={19}
                            className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400"
                        />

                        <input
                            type="text"
                            value={location}
                            onChange={(e) =>
                                setLocation(
                                    e.target.value
                                )
                            }
                            placeholder="Location"
                            className="w-full h-11 rounded-xl border border-slate-300 pl-11 pr-4 outline-none focus:border-blue-500"
                        />

                    </div>


                    {/* Salary */}

                    <div className="relative">

                        <IndianRupee
                            size={18}
                            className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400"
                        />

                        <input
                            type="number"
                            value={minSalary}
                            onChange={(e) =>
                                setMinSalary(
                                    e.target.value
                                )
                            }
                            placeholder="Minimum Salary"
                            className="w-full h-11 rounded-xl border border-slate-300 pl-11 pr-4 outline-none focus:border-blue-500"
                        />

                    </div>


                    {/* Experience */}

                    <div className="relative">

                        <BriefcaseBusiness
                            size={18}
                            className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400"
                        />

                        <input
                            type="number"
                            value={maxExperience}
                            onChange={(e) =>
                                setMaxExperience(
                                    e.target.value
                                )
                            }
                            placeholder="Max Experience (years)"
                            className="w-full h-11 rounded-xl border border-slate-300 pl-11 pr-4 outline-none focus:border-blue-500"
                        />

                    </div>

                </div>


                {/* Bottom Filter Row */}

                <div className="flex justify-between items-center mt-5">

                    <p className="text-sm text-slate-500">

                        <span className="font-semibold text-slate-700">

                            {filteredJobs.length}

                        </span>

                        {" "}jobs found

                    </p>


                    {hasFilters && (

                        <button
                            onClick={clearFilters}
                            className="flex items-center gap-2 text-red-600 font-semibold hover:text-red-700"
                        >

                            <X size={17} />

                            Clear Filters

                        </button>

                    )}

                </div>

            </div>


            {/* ============================
                Jobs
            ============================ */}

            <div className="space-y-6">

                {filteredJobs.length === 0 ? (

                    <div className="bg-white rounded-2xl border border-slate-200 p-12 text-center">

                        <div className="text-5xl mb-4">
                            🔍
                        </div>

                        <h2 className="text-2xl font-bold text-slate-800">

                            No Jobs Found

                        </h2>

                        <p className="text-slate-500 mt-2">

                            Try changing your search or filters.

                        </p>

                    </div>

                ) : (

                    filteredJobs.map(
                        (job, index) => (

                            <div
                                key={job.id}
                                className="bg-white rounded-2xl shadow-sm border border-slate-200 p-6 hover:shadow-md transition"
                            >

                                <div className="flex justify-between items-start gap-6">

                                    <div className="flex-1">

                                        {/* Latest Badge */}

                                        {index === 0 && !hasFilters && (

                                            <span className="inline-block mb-3 px-3 py-1 rounded-full bg-blue-50 text-blue-600 text-xs font-bold">

                                                🆕 Latest Job

                                            </span>

                                        )}


                                        <h2 className="text-2xl font-bold text-slate-800">

                                            {job.title}

                                        </h2>


                                        <p className="text-slate-600 mt-2 font-medium">

                                            🏢 {job.company}

                                        </p>


                                        <div className="flex flex-wrap gap-5 mt-3 text-slate-500">

                                            <span className="flex items-center gap-1">

                                                <MapPin size={16} />

                                                {job.location}

                                            </span>


                                            <span className="flex items-center gap-1 text-blue-600 font-semibold">

                                                <IndianRupee size={16} />

                                                {job.salary}

                                            </span>


                                            <span className="flex items-center gap-1">

                                                <BriefcaseBusiness size={16} />

                                                {job.experience} years experience

                                            </span>

                                        </div>


                                        {job.skills && (

                                            <div className="flex flex-wrap gap-2 mt-4">

                                                {job.skills
                                                    .split(",")
                                                    .map(
                                                        (
                                                            skill,
                                                            skillIndex
                                                        ) => (

                                                            <span
                                                                key={
                                                                    skillIndex
                                                                }
                                                                className="px-3 py-1 rounded-lg bg-slate-100 text-slate-600 text-sm"
                                                            >

                                                                {skill.trim()}

                                                            </span>

                                                        )
                                                    )}

                                            </div>

                                        )}

                                    </div>


                                    {/* Apply Button */}

                                    <div>

                                        {appliedJobs.includes(
                                            job.id
                                        ) ? (

                                            <button
                                                disabled
                                                className="bg-green-600 text-white px-6 py-3 rounded-xl font-semibold cursor-not-allowed"
                                            >

                                                ✔ Applied

                                            </button>

                                        ) : (

                                            <button
                                                onClick={() =>
                                                    handleApply(
                                                        job.id
                                                    )
                                                }
                                                className="bg-blue-600 hover:bg-blue-700 text-white px-6 py-3 rounded-xl font-semibold transition"
                                            >

                                                Apply Now

                                            </button>

                                        )}

                                    </div>

                                </div>

                            </div>

                        )
                    )

                )}

            </div>

        </DashboardLayout>

    );

}

export default BrowseJobs;