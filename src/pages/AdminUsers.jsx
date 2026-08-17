import { useEffect, useState } from "react";
import AdminLayout from "../components/AdminLayout";
import api from "../services/api";

function AdminUsers() {

    const [users, setUsers] = useState([]);
    const [loading, setLoading] = useState(true);
    const [deleting, setDeleting] = useState(null);

    const [recruiterSearch, setRecruiterSearch] = useState("");
    const [candidateSearch, setCandidateSearch] = useState("");


    // ============================
    // Fetch Users
    // ============================

    const fetchUsers = async () => {

        try {

            const token = localStorage.getItem("token");

            const response = await api.get(
                "/api/admin/users",
                {
                    headers: {
                        Authorization: `Bearer ${token}`,
                    },
                }
            );

            if (Array.isArray(response.data)) {

                setUsers(response.data);

            } else {

                console.log(response.data);
                alert("Unable to load users.");

            }

        } catch (error) {

            console.log(error);

            alert(
                error.response?.data ||
                "Failed to load users."
            );

        } finally {

            setLoading(false);

        }
    };


    useEffect(() => {

        fetchUsers();

    }, []);


    // ============================
    // Delete User
    // ============================

    const handleDelete = async (userId, userName) => {

        const confirmDelete = window.confirm(
            `Are you sure you want to remove ${userName} from TalentSync?`
        );

        if (!confirmDelete) {
            return;
        }

        try {

            setDeleting(userId);

            const token = localStorage.getItem("token");

            const response = await api.delete(
                `/api/admin/users/${userId}`,
                {
                    headers: {
                        Authorization: `Bearer ${token}`,
                    },
                }
            );

            alert(
                response.data ||
                "User removed successfully."
            );

            await fetchUsers();

        } catch (error) {

            console.log(error);

            alert(
                error.response?.data ||
                "Failed to remove user."
            );

        } finally {

            setDeleting(null);

        }
    };


    // ============================
    // Filter Users
    // ============================

    const recruiters = users
        .filter(
            (user) => user.role === "RECRUITER"
        )
        .filter(
            (user) =>
                user.name
                    ?.toLowerCase()
                    .includes(
                        recruiterSearch.toLowerCase()
                    ) ||
                user.email
                    ?.toLowerCase()
                    .includes(
                        recruiterSearch.toLowerCase()
                    )
        );


    const candidates = users
        .filter(
            (user) => user.role === "CANDIDATE"
        )
        .filter(
            (user) =>
                user.name
                    ?.toLowerCase()
                    .includes(
                        candidateSearch.toLowerCase()
                    ) ||
                user.email
                    ?.toLowerCase()
                    .includes(
                        candidateSearch.toLowerCase()
                    )
        );


    const recruiterCount = users.filter(
        (user) => user.role === "RECRUITER"
    ).length;


    const candidateCount = users.filter(
        (user) => user.role === "CANDIDATE"
    ).length;


    const adminCount = users.filter(
        (user) => user.role === "ADMIN"
    ).length;


    if (loading) {

        return (

            <AdminLayout>

                <div className="min-h-[70vh] flex items-center justify-center">

                    <p className="text-lg text-slate-500 dark:text-slate-300">
                        Loading users...
                    </p>

                </div>

            </AdminLayout>

        );

    }


    return (

        <AdminLayout>

            <div className="space-y-8">


                {/* ================================= */}
                {/* HEADER */}
                {/* ================================= */}

                <div>

                    <h1 className="
                        text-4xl
                        font-bold
                        text-slate-800
                        dark:text-white
                        flex
                        items-center
                        gap-3
                    ">

                        <span>👥</span>

                        User Management

                    </h1>

                    <p className="
                        text-slate-500
                        dark:text-slate-300
                        mt-2
                    ">
                        Manage recruiters and candidates on TalentSync.
                    </p>

                </div>


                {/* ================================= */}
                {/* SUMMARY CARDS */}
                {/* ================================= */}

                <div className="
                    grid
                    grid-cols-1
                    md:grid-cols-2
                    xl:grid-cols-4
                    gap-5
                ">


                    {/* Total Users */}

                    <div className="
                        bg-white
                        dark:bg-slate-800
                        rounded-2xl
                        border
                        border-slate-200
                        dark:border-slate-700
                        shadow-sm
                        p-6
                    ">

                        <div className="flex items-center justify-between">

                            <div>

                                <p className="text-slate-500 dark:text-slate-300 text-sm">
                                    Total Users
                                </p>

                                <h2 className="text-3xl font-bold text-slate-800 dark:text-white mt-2">
                                    {users.length}
                                </h2>

                                <p className="text-xs text-slate-400 mt-1">
                                    All registered users
                                </p>

                            </div>

                            <div className="
                                w-14
                                h-14
                                rounded-full
                                bg-blue-100
                                flex
                                items-center
                                justify-center
                                text-2xl
                            ">
                                👥
                            </div>

                        </div>

                    </div>


                    {/* Recruiters */}

                    <div className="
                        bg-white
                        dark:bg-slate-800
                        rounded-2xl
                        border
                        border-slate-200
                        dark:border-slate-700
                        shadow-sm
                        p-6
                    ">

                        <div className="flex items-center justify-between">

                            <div>

                                <p className="text-slate-500 dark:text-slate-300 text-sm">
                                    Recruiters
                                </p>

                                <h2 className="text-3xl font-bold text-slate-800 dark:text-white mt-2">
                                    {recruiterCount}
                                </h2>

                                <p className="text-xs text-slate-400 mt-1">
                                    Active recruiters
                                </p>

                            </div>

                            <div className="
                                w-14
                                h-14
                                rounded-full
                                bg-blue-100
                                flex
                                items-center
                                justify-center
                                text-2xl
                            ">
                                👔
                            </div>

                        </div>

                    </div>


                    {/* Candidates */}

                    <div className="
                        bg-white
                        dark:bg-slate-800
                        rounded-2xl
                        border
                        border-slate-200
                        dark:border-slate-700
                        shadow-sm
                        p-6
                    ">

                        <div className="flex items-center justify-between">

                            <div>

                                <p className="text-slate-500 dark:text-slate-300 text-sm">
                                    Candidates
                                </p>

                                <h2 className="text-3xl font-bold text-slate-800 dark:text-white mt-2">
                                    {candidateCount}
                                </h2>

                                <p className="text-xs text-slate-400 mt-1">
                                    Registered candidates
                                </p>

                            </div>

                            <div className="
                                w-14
                                h-14
                                rounded-full
                                bg-purple-100
                                flex
                                items-center
                                justify-center
                                text-2xl
                            ">
                                👤
                            </div>

                        </div>

                    </div>


                    {/* Admin */}

                    <div className="
                        bg-white
                        dark:bg-slate-800
                        rounded-2xl
                        border
                        border-slate-200
                        dark:border-slate-700
                        shadow-sm
                        p-6
                    ">

                        <div className="flex items-center justify-between">

                            <div>

                                <p className="text-slate-500 dark:text-slate-300 text-sm">
                                    Admins
                                </p>

                                <h2 className="text-3xl font-bold text-slate-800 dark:text-white mt-2">
                                    {adminCount}
                                </h2>

                                <p className="text-xs text-slate-400 mt-1">
                                    System administrators
                                </p>

                            </div>

                            <div className="
                                w-14
                                h-14
                                rounded-full
                                bg-green-100
                                flex
                                items-center
                                justify-center
                                text-2xl
                            ">
                                🛡️
                            </div>

                        </div>

                    </div>

                </div>


                {/* ================================= */}
                {/* RECRUITERS */}
                {/* ================================= */}

                <section>

                    <div className="
                        flex
                        flex-col
                        md:flex-row
                        md:items-center
                        md:justify-between
                        gap-4
                        mb-4
                    ">

                        <div>

                            <h2 className="
                                text-2xl
                                font-bold
                                text-slate-800
                                dark:text-white
                                flex
                                items-center
                                gap-2
                            ">

                                👔 Recruiters

                                <span className="
                                    text-sm
                                    font-semibold
                                    bg-blue-100
                                    text-blue-700
                                    px-3
                                    py-1
                                    rounded-full
                                ">
                                    {recruiterCount} users
                                </span>

                            </h2>

                        </div>


                        {/* Search */}

                        <div className="relative">

                            <input
                                type="text"
                                placeholder="Search recruiters..."
                                value={recruiterSearch}
                                onChange={(e) =>
                                    setRecruiterSearch(e.target.value)
                                }
                                className="
                                    w-full
                                    md:w-72
                                    h-11
                                    rounded-xl
                                    border
                                    border-slate-300
                                    dark:border-slate-600
                                    bg-white
                                    dark:bg-slate-800
                                    text-slate-800
                                    dark:text-white
                                    pl-4
                                    pr-10
                                    outline-none
                                    focus:border-blue-500
                                    focus:ring-2
                                    focus:ring-blue-100
                                    dark:focus:ring-blue-900
                                "
                            />

                            <span className="
                                absolute
                                right-4
                                top-1/2
                                -translate-y-1/2
                                text-slate-400
                            ">
                                🔍
                            </span>

                        </div>

                    </div>


                    <div className="
                        bg-white
                        dark:bg-slate-800
                        rounded-2xl
                        border
                        border-slate-200
                        dark:border-slate-700
                        shadow-sm
                        overflow-hidden
                    ">

                        {recruiters.length === 0 ? (

                            <div className="p-10 text-center text-slate-500 dark:text-slate-300">
                                No recruiters found.
                            </div>

                        ) : (

                            <div className="overflow-x-auto">

                                <table className="w-full">

                                    <thead className="
                                        bg-blue-50
                                        dark:bg-blue-950/60
                                        border-b
                                        border-blue-100
                                        dark:border-blue-900
                                    ">

                                        <tr>

                                            <th className="px-6 py-4 text-left text-sm font-semibold text-slate-600 dark:text-slate-200">
                                                #
                                            </th>

                                            <th className="px-6 py-4 text-left text-sm font-semibold text-slate-600 dark:text-slate-200">
                                                Name
                                            </th>

                                            <th className="px-6 py-4 text-left text-sm font-semibold text-slate-600 dark:text-slate-200">
                                                Email
                                            </th>

                                            <th className="px-6 py-4 text-left text-sm font-semibold text-slate-600 dark:text-slate-200">
                                                Role
                                            </th>

                                            <th className="px-6 py-4 text-center text-sm font-semibold text-slate-600 dark:text-slate-200">
                                                Action
                                            </th>

                                        </tr>

                                    </thead>


                                    <tbody>

                                        {recruiters.map(
                                            (user, index) => (

                                                <tr
                                                    key={user.id}
                                                    className="
                                                        border-b
                                                        border-slate-100
                                                        dark:border-slate-700
                                                        bg-white
                                                        dark:bg-slate-800
                                                        hover:bg-blue-50
                                                        dark:hover:bg-blue-900/60
                                                        transition
                                                    "
                                                >

                                                    <td className="px-6 py-5 text-slate-500 dark:text-slate-300">
                                                        {index + 1}
                                                    </td>


                                                    <td className="px-6 py-5">

                                                        <div className="flex items-center gap-3">

                                                            <div className="
                                                                w-10
                                                                h-10
                                                                rounded-full
                                                                bg-blue-100
                                                                text-blue-700
                                                                flex
                                                                items-center
                                                                justify-center
                                                                font-bold
                                                            ">
                                                                {user.name
                                                                    ?.charAt(0)
                                                                    .toUpperCase()}
                                                            </div>

                                                            <span className="
                                                                font-semibold
                                                                text-slate-800
                                                                dark:text-white
                                                            ">
                                                                {user.name}
                                                            </span>

                                                        </div>

                                                    </td>


                                                    <td className="px-6 py-5 text-slate-600 dark:text-slate-300">
                                                        {user.email}
                                                    </td>


                                                    <td className="px-6 py-5">

                                                        <span className="
                                                            px-3
                                                            py-1
                                                            rounded-full
                                                            bg-blue-100
                                                            text-blue-700
                                                            text-xs
                                                            font-bold
                                                        ">
                                                            RECRUITER
                                                        </span>

                                                    </td>


                                                    <td className="px-6 py-5 text-center">

                                                        <button
                                                            onClick={() =>
                                                                handleDelete(
                                                                    user.id,
                                                                    user.name
                                                                )
                                                            }
                                                            disabled={
                                                                deleting ===
                                                                user.id
                                                            }
                                                            className="
                                                                px-4
                                                                py-2
                                                                rounded-xl
                                                                bg-red-50
                                                                dark:bg-red-950/40
                                                                text-red-600
                                                                dark:text-red-400
                                                                border
                                                                border-red-200
                                                                dark:border-red-900
                                                                font-semibold
                                                                hover:bg-red-100
                                                                dark:hover:bg-red-900/60
                                                                transition
                                                                disabled:opacity-50
                                                            "
                                                        >

                                                            {deleting ===
                                                            user.id
                                                                ? "Removing..."
                                                                : "🗑️ Remove"}

                                                        </button>

                                                    </td>

                                                </tr>

                                            )
                                        )}

                                    </tbody>

                                </table>

                            </div>

                        )}

                    </div>

                </section>


                {/* ================================= */}
                {/* CANDIDATES */}
                {/* ================================= */}

                <section>

                    <div className="
                        flex
                        flex-col
                        md:flex-row
                        md:items-center
                        md:justify-between
                        gap-4
                        mb-4
                    ">

                        <div>

                            <h2 className="
                                text-2xl
                                font-bold
                                text-slate-800
                                dark:text-white
                                flex
                                items-center
                                gap-2
                            ">

                                👤 Candidates

                                <span className="
                                    text-sm
                                    font-semibold
                                    bg-purple-100
                                    text-purple-700
                                    px-3
                                    py-1
                                    rounded-full
                                ">
                                    {candidateCount} users
                                </span>

                            </h2>

                        </div>


                        {/* Search */}

                        <div className="relative">

                            <input
                                type="text"
                                placeholder="Search candidates..."
                                value={candidateSearch}
                                onChange={(e) =>
                                    setCandidateSearch(e.target.value)
                                }
                                className="
                                    w-full
                                    md:w-72
                                    h-11
                                    rounded-xl
                                    border
                                    border-slate-300
                                    dark:border-slate-600
                                    bg-white
                                    dark:bg-slate-800
                                    text-slate-800
                                    dark:text-white
                                    pl-4
                                    pr-10
                                    outline-none
                                    focus:border-purple-500
                                    focus:ring-2
                                    focus:ring-purple-100
                                    dark:focus:ring-purple-900
                                "
                            />

                            <span className="
                                absolute
                                right-4
                                top-1/2
                                -translate-y-1/2
                                text-slate-400
                            ">
                                🔍
                            </span>

                        </div>

                    </div>


                    <div className="
                        bg-white
                        dark:bg-slate-800
                        rounded-2xl
                        border
                        border-slate-200
                        dark:border-slate-700
                        shadow-sm
                        overflow-hidden
                    ">

                        {candidates.length === 0 ? (

                            <div className="p-10 text-center text-slate-500 dark:text-slate-300">
                                No candidates found.
                            </div>

                        ) : (

                            <div className="overflow-x-auto">

                                <table className="w-full">

                                    <thead className="
                                        bg-purple-50
                                        dark:bg-purple-950/60
                                        border-b
                                        border-purple-100
                                        dark:border-purple-900
                                    ">

                                        <tr>

                                            <th className="px-6 py-4 text-left text-sm font-semibold text-slate-600 dark:text-slate-200">
                                                #
                                            </th>

                                            <th className="px-6 py-4 text-left text-sm font-semibold text-slate-600 dark:text-slate-200">
                                                Name
                                            </th>

                                            <th className="px-6 py-4 text-left text-sm font-semibold text-slate-600 dark:text-slate-200">
                                                Email
                                            </th>

                                            <th className="px-6 py-4 text-left text-sm font-semibold text-slate-600 dark:text-slate-200">
                                                Role
                                            </th>

                                            <th className="px-6 py-4 text-center text-sm font-semibold text-slate-600 dark:text-slate-200">
                                                Action
                                            </th>

                                        </tr>

                                    </thead>


                                    <tbody>

                                        {candidates.map(
                                            (user, index) => (

                                                <tr
                                                    key={user.id}
                                                    className="
                                                        border-b
                                                        border-slate-100
                                                        dark:border-slate-700
                                                        bg-white
                                                        dark:bg-slate-800
                                                        hover:bg-purple-50
                                                        dark:hover:bg-purple-900/60
                                                        transition
                                                    "
                                                >

                                                    <td className="px-6 py-5 text-slate-500 dark:text-slate-300">
                                                        {index + 1}
                                                    </td>


                                                    <td className="px-6 py-5">

                                                        <div className="flex items-center gap-3">

                                                            <div className="
                                                                w-10
                                                                h-10
                                                                rounded-full
                                                                bg-purple-100
                                                                text-purple-700
                                                                flex
                                                                items-center
                                                                justify-center
                                                                font-bold
                                                            ">
                                                                {user.name
                                                                    ?.charAt(0)
                                                                    .toUpperCase()}
                                                            </div>

                                                            <span className="
                                                                font-semibold
                                                                text-slate-800
                                                                dark:text-white
                                                            ">
                                                                {user.name}
                                                            </span>

                                                        </div>

                                                    </td>


                                                    <td className="px-6 py-5 text-slate-600 dark:text-slate-300">
                                                        {user.email}
                                                    </td>


                                                    <td className="px-6 py-5">

                                                        <span className="
                                                            px-3
                                                            py-1
                                                            rounded-full
                                                            bg-purple-100
                                                            text-purple-700
                                                            text-xs
                                                            font-bold
                                                        ">
                                                            CANDIDATE
                                                        </span>

                                                    </td>


                                                    <td className="px-6 py-5 text-center">

                                                        <button
                                                            onClick={() =>
                                                                handleDelete(
                                                                    user.id,
                                                                    user.name
                                                                )
                                                            }
                                                            disabled={
                                                                deleting ===
                                                                user.id
                                                            }
                                                            className="
                                                                px-4
                                                                py-2
                                                                rounded-xl
                                                                bg-red-50
                                                                dark:bg-red-950/40
                                                                text-red-600
                                                                dark:text-red-400
                                                                border
                                                                border-red-200
                                                                dark:border-red-900
                                                                font-semibold
                                                                hover:bg-red-100
                                                                dark:hover:bg-red-900/60
                                                                transition
                                                                disabled:opacity-50
                                                            "
                                                        >

                                                            {deleting ===
                                                            user.id
                                                                ? "Removing..."
                                                                : "🗑️ Remove"}

                                                        </button>

                                                    </td>

                                                </tr>

                                            )
                                        )}

                                    </tbody>

                                </table>

                            </div>

                        )}

                    </div>

                </section>

            </div>

        </AdminLayout>

    );

}

export default AdminUsers;