import Sidebar from "./Sidebar";
import Navbar from "./Navbar";

function DashboardLayout({ children }) {

    return (

        <div className="
            min-h-screen
            flex
            bg-slate-100
            dark:bg-slate-950
            transition-colors
            duration-300
        ">

            <div className="sticky top-0 h-screen shrink-0">

                <Sidebar />

            </div>


            <div className="
                flex-1
                min-w-0
                h-screen
                overflow-y-auto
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

export default DashboardLayout;