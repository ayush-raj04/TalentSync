import RecruiterLayout from "../components/RecruiterLayout";

function Help() {

    return (

        <RecruiterLayout>

            <h1 className="text-4xl font-bold text-slate-800">
                Help & Support
            </h1>

            <p className="text-slate-500 mt-2 mb-8">
                Need assistance? Contact our support team below.
            </p>

            <div className="space-y-6">

                {/* Support */}

                <div className="bg-white rounded-2xl shadow-sm border border-slate-200 p-8">

                    <h2 className="text-2xl font-bold">
                        📧 TalentSync Support
                    </h2>

                    <p className="text-slate-500 mt-3">
                        For technical issues, job posting problems,
                        application related queries and general support.
                    </p>

                    <p className="mt-5 text-xl font-semibold text-blue-600">
                        support@talentsync.com
                    </p>

                </div>

                {/* Admin */}

                <div className="bg-white rounded-2xl shadow-sm border border-slate-200 p-8">

                    <h2 className="text-2xl font-bold">
                        👨‍💼 Contact Admin
                    </h2>

                    <p className="text-slate-500 mt-3">
                        For recruiter verification,
                        account approval and company related issues.
                    </p>

                    <p className="mt-5 text-xl font-semibold text-blue-600">
                        admin@talentsync.com
                    </p>

                </div>
                <div className="text-center mt-10 text-slate-500">

    <p>Support Hours</p>

    <p className="mt-2">
        Monday - Friday | 9:00 AM - 6:00 PM (IST)
    </p>

</div>

            </div>

        </RecruiterLayout>

    );

}

export default Help;