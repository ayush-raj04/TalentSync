import { useEffect, useState } from "react";
import DashboardLayout from "../components/DashboardLayout";
import api from "../services/api";

function RecruiterApprovals() {

  const [applications, setApplications] = useState([]);
  const [loading, setLoading] = useState(true);

  const fetchApplications = async () => {

    try {

      const token = localStorage.getItem("token");

      const response = await api.get(
        "/api/admin/recruiter-applications",
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );

      setApplications(response.data);

    } catch (error) {

      console.log(error);
      alert("Failed to load recruiter applications");

    } finally {

      setLoading(false);

    }
  };


  useEffect(() => {
    fetchApplications();
  }, []);


  // ==========================
  // Approve
  // ==========================

  const handleApprove = async (id) => {

    try {

      const token = localStorage.getItem("token");

      await api.put(
        `/api/admin/recruiter-applications/${id}/approve`,
        {},
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );

      alert("Recruiter approved successfully ✅");

      fetchApplications();

    } catch (error) {

      console.log(error);
      alert("Failed to approve recruiter");

    }
  };


  // ==========================
  // Reject
  // ==========================

  const handleReject = async (id) => {

    try {

      const token = localStorage.getItem("token");

      await api.put(
        `/api/admin/recruiter-applications/${id}/reject`,
        {},
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );

      alert("Recruiter application rejected ❌");

      fetchApplications();

    } catch (error) {

      console.log(error);
      alert("Failed to reject recruiter");

    }
  };


  if (loading) {

    return (
      <DashboardLayout>

        <div className="flex justify-center items-center h-64">

          <p className="text-lg text-slate-500">
            Loading recruiter applications...
          </p>

        </div>

      </DashboardLayout>
    );

  }


  return (

    <DashboardLayout>

      {/* Header */}

      <div className="mb-8">

        <h1 className="text-4xl font-bold text-slate-800">
          🛡️ Recruiter Approvals
        </h1>

        <p className="text-slate-500 mt-2">
          Review and approve companies before they can access TalentSync.
        </p>

      </div>


      {/* No Applications */}

      {applications.length === 0 ? (

        <div className="bg-white rounded-2xl border border-slate-200 p-10 text-center shadow-sm">

          <div className="text-5xl mb-4">
            🎉
          </div>

          <h2 className="text-2xl font-semibold text-slate-800">
            No Pending Applications
          </h2>

          <p className="text-slate-500 mt-2">
            There are currently no recruiter applications waiting for approval.
          </p>

        </div>

      ) : (

        <div className="space-y-6">

          {applications.map((application) => (

            <div
              key={application.id}
              className="bg-white rounded-2xl border border-slate-200 shadow-sm p-6"
            >

              {/* Company Header */}

              <div className="flex justify-between items-start">

                <div>

                  <h2 className="text-2xl font-bold text-slate-800">
                    🏢 {application.companyName}
                  </h2>

                  <p className="text-blue-600 mt-1">
                    {application.officialEmail}
                  </p>

                </div>

                <span className="px-4 py-2 rounded-full bg-yellow-100 text-yellow-700 font-semibold text-sm">
                  {application.status}
                </span>

              </div>


              {/* Company Information */}

              <div className="grid md:grid-cols-2 gap-5 mt-6">

                <div>
                  <p className="text-sm text-slate-500">
                    Industry
                  </p>

                  <p className="font-semibold text-slate-700">
                    {application.industry || "Not provided"}
                  </p>
                </div>


                <div>
                  <p className="text-sm text-slate-500">
                    Company Size
                  </p>

                  <p className="font-semibold text-slate-700">
                    {application.companySize || "Not provided"}
                  </p>
                </div>


                <div>
                  <p className="text-sm text-slate-500">
                    Location
                  </p>

                  <p className="font-semibold text-slate-700">
                    {application.companyLocation || "Not provided"}
                  </p>
                </div>


                <div>
                  <p className="text-sm text-slate-500">
                    Website
                  </p>

                  <p className="font-semibold text-blue-600">
                    {application.companyWebsite || "Not provided"}
                  </p>
                </div>

              </div>


              {/* Description */}

              <div className="mt-6">

                <p className="text-sm text-slate-500">
                  Company Description
                </p>

                <p className="text-slate-700 mt-1">
                  {application.companyDescription || "Not provided"}
                </p>

              </div>


              {/* Recruiter Information */}

              <div className="mt-6 pt-6 border-t border-slate-200">

                <h3 className="text-xl font-bold text-slate-800 mb-4">
                  👤 Recruiter Information
                </h3>

                <div className="grid md:grid-cols-2 gap-5">

                  <div>

                    <p className="text-sm text-slate-500">
                      Full Name
                    </p>

                    <p className="font-semibold text-slate-700">
                      {application.recruiterFullName}
                    </p>

                  </div>


                  <div>

                    <p className="text-sm text-slate-500">
                      Designation
                    </p>

                    <p className="font-semibold text-slate-700">
                      {application.designation || "Not provided"}
                    </p>

                  </div>


                  <div>

                    <p className="text-sm text-slate-500">
                      Phone
                    </p>

                    <p className="font-semibold text-slate-700">
                      {application.phone || "Not provided"}
                    </p>

                  </div>


                  <div>

                    <p className="text-sm text-slate-500">
                      LinkedIn
                    </p>

                    <p className="font-semibold text-blue-600">
                      {application.linkedin || "Not provided"}
                    </p>

                  </div>


                  <div>

                    <p className="text-sm text-slate-500">
                      Registration Number
                    </p>

                    <p className="font-semibold text-slate-700">
                      {application.registrationNumber || "Not provided"}
                    </p>

                  </div>

                </div>

              </div>


              {/* Actions */}

              <div className="flex justify-end gap-4 mt-8 pt-6 border-t border-slate-200">

                <button
                  onClick={() => handleReject(application.id)}
                  className="px-6 py-3 rounded-xl border border-red-200 text-red-600 font-semibold hover:bg-red-50 transition"
                >
                  ❌ Reject
                </button>


                <button
                  onClick={() => handleApprove(application.id)}
                  className="px-6 py-3 rounded-xl bg-green-600 text-white font-semibold hover:bg-green-700 transition"
                >
                  ✅ Approve Recruiter
                </button>

              </div>

            </div>

          ))}

        </div>

      )}

    </DashboardLayout>

  );
}

export default RecruiterApprovals;