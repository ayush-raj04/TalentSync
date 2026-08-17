import { useState } from "react";
import RecruiterLayout from "../components/RecruiterLayout";
import api from "../services/api";

function PostJob() {

    const [job, setJob] = useState({
        title: "",
        company: "",
        location: "",
        salary: "",
        experience: "",
        skills: "",
        description: "",
    });

    const handleChange = (e) => {

        setJob({
            ...job,
            [e.target.name]: e.target.value,
        });

    };

    const handleSubmit = async (e) => {

        e.preventDefault();

        try {

            const token = localStorage.getItem("token");

            await api.post("/api/jobs", job, {
                headers: {
                    Authorization: `Bearer ${token}`,
                },
            });

            alert("Job Posted Successfully ✅");

            setJob({
                title: "",
                company: "",
                location: "",
                salary: "",
                experience: "",
                skills: "",
                description: "",
            });

        } catch (error) {

            console.log(error);
            alert("Failed to Post Job");

        }

    };

    return (

        <RecruiterLayout>

            <h1 className="text-4xl font-bold text-slate-800 mb-8">
                Post New Job
            </h1>
            <p className="text-slate-500 mt-2 mb-8">
    Fill in the details below to publish a new job opening.
</p>

            <form
                onSubmit={handleSubmit}
                className="bg-white rounded-2xl shadow-sm border border-slate-200 p-8 space-y-6"
            >

                <input
                    type="text"
                    name="title"
                    placeholder="Job Title"
                    value={job.title}
                    onChange={handleChange}
                    className="w-full border rounded-xl p-4"
                />

                <input
                    type="text"
                    name="company"
                    placeholder="Company Name"
                    value={job.company}
                    onChange={handleChange}
                    className="w-full border rounded-xl p-4"
                />

                <input
                    type="text"
                    name="location"
                    placeholder="Location"
                    value={job.location}
                    onChange={handleChange}
                    className="w-full border rounded-xl p-4"
                />

                <input
                    type="number"
                    name="salary"
                    placeholder="Salary"
                    value={job.salary}
                    onChange={handleChange}
                    className="w-full border rounded-xl p-4"
                />

                <input
                    type="number"
                    name="experience"
                    placeholder="Experience (Years)"
                    value={job.experience}
                    onChange={handleChange}
                    className="w-full border rounded-xl p-4"
                />

                <input
                    type="text"
                    name="skills"
                    placeholder="Skills Required"
                    value={job.skills}
                    onChange={handleChange}
                    className="w-full border rounded-xl p-4"
                />

                <textarea
                    rows="5"
                    name="description"
                    placeholder="Job Description"
                    value={job.description}
                    onChange={handleChange}
                    className="w-full border rounded-xl p-4"
                ></textarea>

                <div className="flex justify-end pt-4">

    <button
        type="submit"
        className="bg-blue-600 hover:bg-blue-700 text-white px-10 py-3 rounded-xl font-semibold shadow-md transition duration-300"
    >
        🚀 Post Job
    </button>

</div>

            </form>

        </RecruiterLayout>

    );

}

export default PostJob;