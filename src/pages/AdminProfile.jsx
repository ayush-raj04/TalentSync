import AdminLayout from "../components/AdminLayout";

function AdminProfile() {

    return (

        <AdminLayout>

            {/* Heading */}

            <div className="mb-8">

                <h1 className="text-4xl font-bold text-slate-800">
                    👤 Admin Profile
                </h1>

                <p className="text-slate-500 mt-2">
                    Manage your TalentSync administrator profile.
                </p>

            </div>


            {/* Profile Card */}

            <div className="bg-white rounded-2xl border border-slate-200 shadow-sm p-8 max-w-3xl">

                {/* Header */}

                <div className="flex items-center gap-5 mb-8">

                    <div className="w-20 h-20 rounded-full bg-blue-100 flex items-center justify-center text-4xl">
                        👑
                    </div>

                    <div>

                        <h2 className="text-2xl font-bold text-slate-800">
                            Admin
                        </h2>

                        <p className="text-slate-500 mt-1">
                            TalentSync Administrator
                        </p>

                    </div>

                </div>


                {/* Details */}

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">

                    <div className="bg-slate-50 rounded-xl p-5">

                        <p className="text-sm text-slate-500">
                            Role
                        </p>

                        <p className="text-lg font-bold text-slate-800 mt-1">
                            ADMIN
                        </p>

                    </div>


                    <div className="bg-green-50 rounded-xl p-5">

                        <p className="text-sm text-slate-500">
                            Access
                        </p>

                        <p className="text-lg font-bold text-green-700 mt-1">
                            Full Platform Access
                        </p>

                    </div>

                </div>

            </div>

        </AdminLayout>
    );
}

export default AdminProfile;