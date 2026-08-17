import RecruiterSidebar from "./RecruiterSidebar";
import Navbar from "./Navbar";

function RecruiterLayout({ children }) {

    return (

        <div className="
            flex
            bg-slate-100
            dark:bg-slate-950
            min-h-screen
            transition-colors
            duration-300
        ">

            <RecruiterSidebar />

            <div className="
                flex-1
                flex
                flex-col
                bg-slate-100
                dark:bg-slate-950
                transition-colors
                duration-300
            ">

                <Navbar />

                <main className="p-10">

                    {children}

                </main>

            </div>

        </div>

    );

}

export default RecruiterLayout;