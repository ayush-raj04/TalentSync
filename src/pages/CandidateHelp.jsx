import DashboardLayout from "../components/DashboardLayout";

function CandidateHelp() {

    const faqs = [

        {
            question: "💼 How do I apply for a job?",
            answer: "Go to Browse Jobs and click the Apply button."
        },

        {
            question: "📄 How do I upload my resume?",
            answer: "Open My Resume from the sidebar and upload your latest resume."
        },

        {
            question: "🔄 Can I replace my resume?",
            answer: "Yes. Simply upload a new resume and it will replace the old one."
        },

        {
            question: "📌 Why can't I apply twice?",
            answer: "TalentSync allows only one application per job."
        },

        {
            question: "⏳ Why is my application status not changing?",
            answer: "Recruiters manually review applications. Please wait for an update."
        },

        {
            question: "🔐 I forgot my password.",
            answer: "Please contact TalentSync Support."
        },

        {
            question: "⚙️ I found a bug.",
            answer: "Email us with screenshots and issue details."
        },

        {
            question: "❓ Need more help?",
            answer: "Our support team is available 24×7."
        }

    ];

    return (

        <DashboardLayout>

            <h1 className="text-4xl font-bold text-slate-800">
                🛟 Help & Support
            </h1>

            <p className="text-slate-500 mt-2 mb-8">
                TalentSync Support is available 24×7 to help you.
            </p>

            <div className="bg-white rounded-2xl border border-slate-200 shadow-sm p-8 mb-8">

                <h2 className="text-2xl font-bold">
                    📧 TalentSync Support
                </h2>

                <p className="text-slate-500 mt-3">
                    Need help with jobs, resumes or applications?
                </p>

                <p className="text-blue-600 text-xl font-semibold mt-5">
                    support@talentsync.com
                </p>

                <p className="text-green-600 font-semibold mt-2">
                    🟢 Available 24 × 7
                </p>

            </div>

            <div className="space-y-5">

                {faqs.map((faq, index) => (

                    <div
                        key={index}
                        className="bg-white rounded-2xl border border-slate-200 shadow-sm p-6"
                    >

                        <h3 className="text-xl font-bold">
                            {faq.question}
                        </h3>

                        <p className="text-slate-500 mt-3">
                            {faq.answer}
                        </p>

                    </div>

                ))}

            </div>

        </DashboardLayout>

    );

}

export default CandidateHelp;