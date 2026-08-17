import DashboardLayout from "../components/DashboardLayout";

function AboutUs() {

    return (

        <DashboardLayout>

            {/* Header */}

            <div className="mb-10">

                <h1 className="text-4xl font-bold text-slate-800 dark:text-white">
                    ℹ️ About TalentSync
                </h1>

                <p className="text-slate-500 dark:text-slate-300 mt-2">
                    Connecting talented people with the right opportunities.
                </p>

            </div>


            {/* About TalentSync */}

            <div className="
                bg-white dark:bg-slate-800
                rounded-2xl
                border border-slate-200 dark:border-slate-700
                shadow-sm
                p-8
                mb-6
            ">

                <h2 className="text-2xl font-bold text-slate-800 dark:text-white">
                    🚀 What is TalentSync?
                </h2>

                <p className="text-slate-600 dark:text-slate-300 leading-7 mt-4">
                    TalentSync is a modern recruitment platform designed
                    to connect talented candidates with recruiters and
                    meaningful career opportunities.
                </p>

                <p className="text-slate-600 dark:text-slate-300 leading-7 mt-4">
                    Our platform makes the recruitment process simple,
                    transparent and organized. Candidates can discover
                    jobs, apply for opportunities, manage their resumes
                    and track their applications from one place.
                </p>

                <p className="text-slate-600 dark:text-slate-300 leading-7 mt-4">
                    Recruiters can post jobs, manage applicants, review
                    candidate resumes and update application statuses
                    efficiently.
                </p>

            </div>


            {/* Vision */}

            <div className="
                bg-white dark:bg-slate-800
                rounded-2xl
                border border-slate-200 dark:border-slate-700
                shadow-sm
                p-8
                mb-6
            ">

                <h2 className="text-2xl font-bold text-slate-800 dark:text-white">
                    👁️ Our Vision
                </h2>

                <p className="text-slate-600 dark:text-slate-300 leading-7 mt-4">
                    Our vision is to build a smarter and more transparent
                    hiring ecosystem where the right talent meets the
                    right opportunity without unnecessary complexity.
                </p>

                <p className="text-slate-600 dark:text-slate-300 leading-7 mt-4">
                    We aim to make recruitment faster, accessible and
                    user-friendly for both candidates and organizations.
                </p>

            </div>


            {/* Mission */}

            <div className="
                bg-white dark:bg-slate-800
                rounded-2xl
                border border-slate-200 dark:border-slate-700
                shadow-sm
                p-8
                mb-6
            ">

                <h2 className="text-2xl font-bold text-slate-800 dark:text-white">
                    🎯 Our Mission
                </h2>

                <p className="text-slate-600 dark:text-slate-300 leading-7 mt-4">
                    Our mission is to simplify the hiring journey by
                    providing candidates and recruiters with powerful,
                    easy-to-use tools that help them connect, communicate
                    and grow.
                </p>

            </div>


            {/* What We Offer */}

            <div className="
                bg-white dark:bg-slate-800
                rounded-2xl
                border border-slate-200 dark:border-slate-700
                shadow-sm
                p-8
            ">

                <h2 className="text-2xl font-bold text-slate-800 dark:text-white">
                    ✨ What TalentSync Offers
                </h2>


                <div className="grid md:grid-cols-2 gap-5 mt-6">


                    {/* Candidate */}

                    <div className="
                        bg-blue-50 dark:bg-blue-950/60
                        border border-blue-100 dark:border-blue-900
                        rounded-xl
                        p-5
                    ">

                        <h3 className="
                            font-bold
                            text-lg
                            text-slate-800 dark:text-white
                        ">
                            👨‍💻 For Candidates
                        </h3>

                        <p className="
                            text-slate-600
                            dark:text-slate-300
                            mt-2
                        ">
                            Discover jobs, apply easily, manage your
                            resume and track your application journey.
                        </p>

                    </div>


                    {/* Recruiter */}

                    <div className="
                        bg-green-50 dark:bg-slate-700
                        border border-green-100 dark:border-slate-600
                        rounded-xl
                        p-5
                    ">

                        <h3 className="
                            font-bold
                            text-lg
                            text-slate-800 dark:text-white
                        ">
                            👔 For Recruiters
                        </h3>

                        <p className="
                            text-slate-600
                            dark:text-slate-300
                            mt-2
                        ">
                            Post jobs, manage applicants, review resumes
                            and efficiently manage recruitment.
                        </p>

                    </div>

                </div>

            </div>

        </DashboardLayout>

    );

}

export default AboutUs;