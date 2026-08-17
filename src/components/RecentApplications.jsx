import { useEffect, useState } from "react";
import api from "../services/api";

function RecentApplications() {

    const [applications, setApplications] = useState([]);

    useEffect(() => {

        const fetchApplications = async () => {

            try {

                const token = localStorage.getItem("token");

                const response = await api.get(
                    "/api/applications/my",
                    {
                        headers: {
                            Authorization: `Bearer ${token}`,
                        },
                    }
                );

                setApplications(response.data);

            } catch (error) {

                console.log(error);

            }

        };

        fetchApplications();

    }, []);

    return (

        <div className="
            bg-white
            dark:bg-slate-900
            rounded-2xl
            border
            border-slate-200
            dark:border-slate-700
            shadow-sm
            mt-8
            overflow-hidden
            transition-colors
            duration-300
        ">

            {/* ============================
                Header
            ============================ */}

            <div className="
                px-6
                py-5
                border-b
                border-slate-200
                dark:border-slate-700
            ">

                <h2 className="
                    text-2xl
                    font-bold
                    text-slate-800
                    dark:text-white
                ">
                    Recent Applications
                </h2>

            </div>


            {/* ============================
                Table
            ============================ */}

            <table className="w-full">

                <thead>

                    <tr className="
                        text-left
                        border-b
                        border-slate-200
                        dark:border-slate-700
                        bg-white
                        dark:bg-slate-900
                    ">

                        <th className="
                            p-4
                            text-slate-800
                            dark:text-white
                            font-semibold
                        ">
                            Company
                        </th>

                        <th className="
                            text-slate-800
                            dark:text-white
                            font-semibold
                        ">
                            Job
                        </th>

                        <th className="
                            text-slate-800
                            dark:text-white
                            font-semibold
                        ">
                            Date
                        </th>

                        <th className="
                            text-slate-800
                            dark:text-white
                            font-semibold
                        ">
                            Status
                        </th>

                    </tr>

                </thead>


                <tbody>

                    {applications.map((app) => (

                        <tr
                            key={app.id}
                            className="
                                border-b
                                border-slate-200
                                dark:border-slate-700
                                bg-white
                                dark:bg-slate-900
                                hover:bg-slate-50
                                dark:hover:bg-slate-800
                                transition-colors
                                duration-200
                            "
                        >

                            {/* Company */}

                            <td className="
                                p-4
                                text-slate-800
                                dark:text-white
                                font-medium
                            ">
                                {app.job.company}
                            </td>


                            {/* Job */}

                            <td className="
                                text-slate-800
                                dark:text-white
                            ">
                                {app.job.title}
                            </td>


                            {/* Date */}

                            <td className="
                                text-slate-700
                                dark:text-slate-300
                            ">

                                {new Date(
                                    app.appliedDate
                                ).toLocaleDateString(
                                    "en-GB",
                                    {
                                        day: "2-digit",
                                        month: "short",
                                        year: "numeric",
                                    }
                                )}

                            </td>


                            {/* Status */}

                            <td>

                                <span
                                    className={`
                                        px-3
                                        py-1
                                        rounded-full
                                        text-sm
                                        font-medium

                                        ${
                                            app.status === "APPLIED"
                                                ? "bg-yellow-100 text-yellow-700 dark:bg-yellow-900/40 dark:text-yellow-300"

                                                : app.status === "SHORTLISTED"
                                                ? "bg-green-100 text-green-700 dark:bg-green-900/40 dark:text-green-300"

                                                : app.status === "REJECTED"
                                                ? "bg-red-100 text-red-700 dark:bg-red-900/40 dark:text-red-300"

                                                : "bg-blue-100 text-blue-700 dark:bg-blue-900/40 dark:text-blue-300"
                                        }
                                    `}
                                >

                                    {
                                        app.status === "APPLIED"
                                            ? "Pending"
                                            : app.status === "SHORTLISTED"
                                            ? "Shortlisted"
                                            : app.status === "REJECTED"
                                            ? "Rejected"
                                            : app.status
                                    }

                                </span>

                            </td>

                        </tr>

                    ))}

                </tbody>

            </table>

        </div>

    );

}

export default RecentApplications;