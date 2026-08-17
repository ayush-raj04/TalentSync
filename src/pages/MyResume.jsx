import { useRef, useState } from "react";
import DashboardLayout from "../components/DashboardLayout";
import api from "../services/api";
import { useEffect } from "react";

function MyResume() {

    const fileInputRef = useRef();

    const [selectedFile, setSelectedFile] = useState(null);

    const [lastUpdated, setLastUpdated] = useState("");

    const handleUpload = async () => {

        if (!selectedFile) {
            alert("Please select a resume.");
            return;
        }

        try {

            const token = localStorage.getItem("token");

            const formData = new FormData();

            formData.append("file", selectedFile);

            await api.post("/api/resume/upload", formData, {
                headers: {
                    Authorization: `Bearer ${token}`,
                    "Content-Type": "multipart/form-data",
                },
            });
            setSelectedFile({
    name: formData.get("file").name,
});
              setSelectedFile({
    name: selectedFile.name,
});

setLastUpdated(
    new Date().toLocaleString("en-IN", {
        day: "2-digit",
        month: "short",
        year: "numeric",
        hour: "2-digit",
        minute: "2-digit",
    })
);
            alert("🎉 Resume Uploaded Successfully!");

        } catch (error) {

            console.log(error);

            alert("❌ Upload Failed");

        }

    };
   const handleView = async () => {

    try {

        const token = localStorage.getItem("token");

        const response = await api.get("/api/resume/view", {
            headers: {
                Authorization: `Bearer ${token}`,
            },
            responseType: "blob",
        });

        const file = new Blob(
    [response.data],
    {
        type: "application/pdf",
    }
);

const fileURL = URL.createObjectURL(file);

window.open(fileURL, "_blank");

        window.open(fileURL, "_blank");

    } catch (error) {

        console.log(error);

        alert("❌ Resume not found.");

    }

};

const handleDelete = async () => {

    const confirmDelete = window.confirm(
        "Are you sure you want to delete your resume?"
    );

    if (!confirmDelete) return;

    try {

        const token = localStorage.getItem("token");

        await api.delete("/api/resume/delete", {
            headers: {
                Authorization: `Bearer ${token}`,
            },
        });

        setSelectedFile(null);

        alert("🗑 Resume Deleted Successfully");

    } catch (error) {

        console.log(error);

        alert("Delete Failed");

    }

};
useEffect(() => {

    fetchProfile();

}, []);

const fetchProfile = async () => {

    try {

        const token = localStorage.getItem("token");

        const response = await api.get("/api/user/profile", {
            headers: {
                Authorization: `Bearer ${token}`,
            },
        });

        if (response.data.resumePath) {

            setSelectedFile({
                name: response.data.resumePath,
            });

        }

        if (response.data.resumeUpdatedAt) {

            setLastUpdated(

                new Date(response.data.resumeUpdatedAt)
                    .toLocaleString("en-IN", {
                        day: "2-digit",
                        month: "short",
                        year: "numeric",
                        hour: "2-digit",
                        minute: "2-digit",
                    })

            );

        }

    } catch (error) {

        console.log(error);

    }

};


    return (

        <DashboardLayout>

            <h1 className="text-4xl font-bold text-slate-800">
                📄 My Resume
            </h1>

            <p className="text-slate-500 mt-2 mb-8">
                Upload and manage your latest resume for recruiters.
            </p>

            <div className="bg-white rounded-2xl shadow-sm border border-slate-200 p-10">

                <h2 className="text-3xl font-bold text-slate-800">
                    Resume Management
                </h2>

                <p className="text-slate-500 mt-3">
                    Keep your resume updated to improve your chances of getting hired.
                </p>

                {/* Hidden Input */}

                <input
                    type="file"
                    ref={fileInputRef}
                    hidden
                    accept=".pdf,.doc,.docx"
                    onChange={(e) => {

                        if (e.target.files.length > 0) {
                            setSelectedFile(e.target.files[0]);
                        }

                    }}
                />

                {/* Current Resume */}

                <div className="mt-8 rounded-xl border bg-slate-50 p-6">

                    <h3 className="text-xl font-bold">
                        📑 Current Resume
                    </h3>

                    <p className="mt-4 text-slate-600">

                        {selectedFile ? (

                            <>
                                ✅ <span className="font-semibold">
    {selectedFile.name.replace(/^\d+_/, "")}
</span>
                            </>

                        ) : (

                            "❌ No resume selected"

                        )}

                    </p>
                    {lastUpdated && (

    <p className="mt-3 text-sm text-slate-500">

        🕒 Last Updated :
        <span className="font-medium">
            {" "}{lastUpdated}
        </span>

    </p>

)}

                </div>

                {/* Buttons */}

                <div className="mt-8 flex flex-wrap gap-4">

                    <button
                        onClick={() => fileInputRef.current.click()}
                        className="bg-slate-700 hover:bg-slate-800 text-white px-6 py-3 rounded-xl font-semibold transition"
                    >
                        📂 Choose Resume
                    </button>

                    <button
                        onClick={handleUpload}
                        className="bg-blue-600 hover:bg-blue-700 text-white px-6 py-3 rounded-xl font-semibold transition"
                    >
                        ⬆ Upload Resume
                    </button>

                   <button
    onClick={handleView}
    className="bg-green-600 hover:bg-green-700 text-white px-6 py-3 rounded-xl font-semibold transition"
>
    👀 View Resume
</button>

                    <button
    onClick={handleDelete}
    className="bg-red-600 hover:bg-red-700 text-white px-6 py-3 rounded-xl font-semibold transition"
>
    🗑 Delete Resume
</button>

                </div>

                {/* Footer */}

                <div className="mt-10 border-t pt-6">

                    <p className="text-sm text-slate-500">

                        📌 Supported Formats :
                        <span className="font-semibold">
                            {" "}PDF, DOC, DOCX
                        </span>

                    </p>

                    <p className="text-sm text-slate-500 mt-2">

                        💡 Keep your resume updated before applying for jobs.

                    </p>

                </div>

            </div>

        </DashboardLayout>

    );

}

export default MyResume;