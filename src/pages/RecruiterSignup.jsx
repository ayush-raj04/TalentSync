import LoginHero from "../components/LoginHero";
import RecruiterSignupForm from "../components/RecruiterSignupForm";

function RecruiterSignup() {
    return (
        <div className="h-screen w-full overflow-hidden bg-[#F7FAFF]">

            <div className="grid lg:grid-cols-2 h-full min-w-0">

                {/* ================================================= */}
                {/* LEFT SIDE - FIXED */}
                {/* ================================================= */}

                <div className="relative h-screen min-w-0 overflow-hidden">

                    {/* Background */}

                    <div className="absolute -top-40 -left-32 w-96 h-96 rounded-full bg-blue-100 blur-3xl opacity-60">
                    </div>

                    <div className="absolute bottom-0 left-20 w-72 h-72 rounded-full bg-sky-100 blur-3xl opacity-50">
                    </div>

                    <div className="absolute top-16 right-16 grid grid-cols-4 gap-3 opacity-30">

                        {Array.from({ length: 16 }).map((_, i) => (
                            <div
                                key={i}
                                className="w-2 h-2 rounded-full bg-blue-300"
                            />
                        ))}

                    </div>

                    <div className="absolute top-40 right-12 w-16 h-16 rounded-full border-4 border-blue-200 opacity-50">
                    </div>


                    {/* ================= TALENTSYNC ================= */}

                    <div className="relative h-full w-full flex justify-center overflow-hidden">

                        <div
                            className="
                                w-full
                                max-w-[760px]
                                pt-2
                                scale-[0.88]
                                origin-top-center
                            "
                        >

                            <LoginHero />

                        </div>

                    </div>

                </div>


                {/* ================================================= */}
                {/* RIGHT SIDE - SCROLLABLE */}
                {/* ================================================= */}

                <div className="relative h-screen min-w-0 overflow-y-auto overflow-x-hidden">

                    {/* Background */}

                    <div className="absolute -top-40 right-0 w-[700px] h-[700px] rounded-full bg-blue-100 blur-3xl opacity-60 pointer-events-none">
                    </div>

                    <div className="absolute bottom-0 -right-20 w-[400px] h-[400px] rounded-full bg-sky-100 blur-3xl opacity-50 pointer-events-none">
                    </div>


                    {/* Recruiter Form */}

                    <div className="relative w-full flex justify-center px-4 sm:px-6 py-8">

                        <div className="w-full max-w-[600px]">

                            <RecruiterSignupForm />

                        </div>

                    </div>

                </div>

            </div>

        </div>
    );
}

export default RecruiterSignup;