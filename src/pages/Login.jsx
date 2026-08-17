import LoginHero from "../components/LoginHero";
import LoginForm from "../components/LoginForm";

function Login() {
    return (
        <div className="min-h-screen bg-[#F7FAFF]">

            <div className="grid lg:grid-cols-2 min-h-screen">

                {/* ================= LEFT ================= */}

                <div className="relative flex items-center justify-center overflow-hidden">

                    {/* Background */}

                    <div className="absolute -top-40 -left-32 w-96 h-96 rounded-full bg-blue-100 blur-3xl opacity-60">
                    </div>

                    <div className="absolute bottom-0 left-20 w-72 h-72 rounded-full bg-sky-100 blur-3xl opacity-50">
                    </div>

                    <div className="absolute top-16 right-20 grid grid-cols-4 gap-3 opacity-30">

                        {Array.from({ length: 16 }).map((_, i) => (
                            <div
                                key={i}
                                className="w-2 h-2 rounded-full bg-blue-300"
                            />
                        ))}

                    </div>

                    <div className="absolute top-40 right-16 w-16 h-16 rounded-full border-4 border-blue-200 opacity-50">
                    </div>

                    <LoginHero />

                </div>


                {/* ================= RIGHT ================= */}

                <div className="relative flex items-center justify-center overflow-y-auto px-4 py-6">

                    {/* Premium Background */}

                    <div className="absolute -top-40 right-0 w-[700px] h-[700px] rounded-full bg-blue-100 blur-3xl opacity-60">
                    </div>

                    <div className="absolute bottom-0 -right-20 w-[400px] h-[400px] rounded-full bg-sky-100 blur-3xl opacity-50">
                    </div>

                    <div className="absolute top-16 left-12 grid grid-cols-4 gap-3 opacity-30">

                        {Array.from({ length: 16 }).map((_, i) => (
                            <div
                                key={i}
                                className="w-2 h-2 rounded-full bg-blue-300"
                            />
                        ))}

                    </div>

                    <div className="absolute top-44 right-20 w-20 h-20 rounded-full border-[6px] border-blue-200 opacity-40">
                    </div>


                    <LoginForm />

                </div>

            </div>

        </div>
    );
}

export default Login;