import { useEffect, useState } from "react";

import {
    Gift,
    UserRound,
    BriefcaseBusiness,
    Building2,
    CalendarDays,
    IndianRupee,
    Search,
    FileText
} from "lucide-react";

import AdminLayout from "../components/AdminLayout";
import api from "../services/api";


function AdminOffers() {

    const [offers, setOffers] = useState([]);

    const [loading, setLoading] = useState(true);

    const [search, setSearch] = useState("");


    // ============================
    // Fetch Offers
    // ============================

    useEffect(() => {

        const fetchOffers = async () => {

            try {

                const token =
                    localStorage.getItem("token");

                const response = await api.get(
                    "/api/admin/offers",
                    {
                        headers: {
                            Authorization: `Bearer ${token}`,
                        },
                    }
                );

                setOffers(response.data);

            } catch (error) {

                console.log(
                    "Offers Error:",
                    error
                );

            } finally {

                setLoading(false);

            }

        };

        fetchOffers();

    }, []);


    // ============================
    // Search
    // ============================

    const filteredOffers =
        offers.filter((offer) => {

            const candidate =
                offer.application?.candidate?.name
                    ?.toLowerCase() || "";

            const email =
                offer.application?.candidate?.email
                    ?.toLowerCase() || "";

            const position =
                offer.position
                    ?.toLowerCase() || "";

            const company =
                offer.application?.job?.company
                    ?.toLowerCase() || "";

            const searchText =
                search.toLowerCase();

            return (
                candidate.includes(searchText) ||
                email.includes(searchText) ||
                position.includes(searchText) ||
                company.includes(searchText)
            );

        });


    return (

        <AdminLayout>

            {/* ============================
                Heading
            ============================ */}

            <div className="mb-8">

                <div className="flex items-center gap-3">

                    <div className="w-14 h-14 rounded-2xl bg-green-50 flex items-center justify-center">

                        <Gift
                            size={30}
                            className="text-green-600"
                        />

                    </div>

                    <div>

                        <h1 className="text-4xl font-bold text-slate-800">

                            Offers

                        </h1>

                        <p className="text-slate-500 mt-1">

                            Monitor offer letters sent to candidates.

                        </p>

                    </div>

                </div>

            </div>


            {/* ============================
                Search
            ============================ */}

            <div className="bg-white rounded-2xl border border-slate-200 shadow-sm p-5 mb-6">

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
                        placeholder="Search candidate, position or company..."
                        className="w-full h-12 rounded-xl border border-slate-300 pl-12 pr-4 outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
                    />

                </div>

            </div>


            {/* ============================
                Offers Card
            ============================ */}

            <div className="bg-white rounded-2xl border border-slate-200 shadow-sm overflow-hidden">

                <div className="px-6 py-5 border-b border-slate-200">

                    <h2 className="text-xl font-bold text-slate-800">

                        All Offers

                    </h2>

                    <p className="text-sm text-slate-500 mt-1">

                        {filteredOffers.length} offer
                        {filteredOffers.length !== 1
                            ? "s"
                            : ""}

                    </p>

                </div>


                {/* Loading */}

                {loading && (

                    <div className="p-10 text-center text-slate-500">

                        Loading offers...

                    </div>

                )}


                {/* Empty */}

                {!loading &&
                    filteredOffers.length === 0 && (

                        <div className="p-12 text-center">

                            <div className="w-16 h-16 mx-auto rounded-2xl bg-slate-100 flex items-center justify-center">

                                <Gift
                                    size={30}
                                    className="text-slate-400"
                                />

                            </div>

                            <h3 className="text-xl font-semibold text-slate-700 mt-4">

                                No Offers Found

                            </h3>

                            <p className="text-slate-500 mt-2">

                                There are currently no offer letters.

                            </p>

                        </div>

                    )}


                {/* ============================
                    Offer List
                ============================ */}

                {!loading &&
                    filteredOffers.length > 0 && (

                        <div className="divide-y divide-slate-200">

                            {filteredOffers.map(
                                (offer) => (

                                    <div
                                        key={offer.id}
                                        className="p-6 hover:bg-slate-50 transition"
                                    >

                                        <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">


                                            {/* ====================
                                                Candidate
                                            ==================== */}

                                            <div>

                                                <div className="flex items-center gap-3">

                                                    <div className="w-11 h-11 rounded-xl bg-purple-50 flex items-center justify-center">

                                                        <UserRound
                                                            size={22}
                                                            className="text-purple-600"
                                                        />

                                                    </div>

                                                    <div>

                                                        <p className="font-semibold text-slate-800">

                                                            {offer.application?.candidate?.name ||
                                                                "Unknown Candidate"}

                                                        </p>

                                                        <p className="text-sm text-slate-500">

                                                            {offer.application?.candidate?.email ||
                                                                "No email"}

                                                        </p>

                                                    </div>

                                                </div>

                                            </div>


                                            {/* ====================
                                                Position / Company
                                            ==================== */}

                                            <div>

                                                <div className="flex items-center gap-2">

                                                    <BriefcaseBusiness
                                                        size={18}
                                                        className="text-blue-600"
                                                    />

                                                    <p className="font-semibold text-slate-800">

                                                        {offer.position ||
                                                            "Position not specified"}

                                                    </p>

                                                </div>

                                                <div className="flex items-center gap-2 mt-2 text-sm text-slate-500">

                                                    <Building2
                                                        size={16}
                                                    />

                                                    {offer.application?.job?.company ||
                                                        "Unknown Company"}

                                                </div>

                                            </div>


                                            {/* ====================
                                                Salary / Date
                                            ==================== */}

                                            <div className="space-y-2">

                                                <div className="flex items-center gap-2 text-sm text-slate-600">

                                                    <IndianRupee
                                                        size={17}
                                                        className="text-green-600"
                                                    />

                                                    <span className="font-semibold">

                                                        {offer.salary ||
                                                            "Not specified"}

                                                    </span>

                                                </div>

                                                <div className="flex items-center gap-2 text-sm text-slate-500">

                                                    <CalendarDays
                                                        size={17}
                                                    />

                                                    {offer.offerDate ||
                                                        "Date not available"}

                                                </div>

                                            </div>


                                            {/* ====================
                                                Status
                                            ==================== */}

                                            <div className="flex lg:justify-end items-start">

                                                <span className="px-4 py-2 rounded-full bg-green-50 text-green-600 text-sm font-semibold">

                                                    {offer.status ||
                                                        "UNKNOWN"}

                                                </span>

                                            </div>

                                        </div>


                                        {/* ====================
                                            Message
                                        ==================== */}

                                        {offer.message && (

                                            <div className="mt-5 ml-14 bg-slate-50 rounded-xl p-4">

                                                <div className="flex items-center gap-2">

                                                    <FileText
                                                        size={16}
                                                        className="text-slate-500"
                                                    />

                                                    <p className="text-sm font-medium text-slate-500">

                                                        Offer Message

                                                    </p>

                                                </div>

                                                <p className="text-sm text-slate-700 mt-2">

                                                    {offer.message}

                                                </p>

                                            </div>

                                        )}

                                    </div>

                                )
                            )}

                        </div>

                    )}

            </div>

        </AdminLayout>

    );

}

export default AdminOffers;