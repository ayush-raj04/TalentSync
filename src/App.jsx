import { Routes, Route } from "react-router-dom";

import Login from "./pages/Login";
import Signup from "./pages/Signup";

import AdminDashboard from "./pages/AdminDashboard";
import RecruiterDashboard from "./pages/RecruiterDashboard";
import CandidateDashboard from "./pages/CandidateDashboard";

import BrowseJobs from "./pages/BrowseJobs";
import Profile from "./pages/Profile";
import PostJob from "./pages/PostJob";
import MyJobs from "./pages/MyJobs";
import Applicants from "./pages/Applicants";
import Help from "./pages/Help";
import MyResume from "./pages/MyResume";
import CandidateHelp from "./pages/CandidateHelp";
import MyApplications from "./pages/MyApplications";
import AboutUs from "./pages/AboutUs";

import ScheduledInterviews from "./pages/ScheduledInterviews";
import MyOfferLetter from "./pages/MyOfferLetter";
import MyInterviews from "./pages/MyInterviews";
import InterviewPreparation from "./pages/InterviewPreparation";
import InterviewRoom from "./pages/InterviewRoom";

import AdminProfile from "./pages/AdminProfile";
import AdminUsers from "./pages/AdminUsers";

import RecruiterSignup from "./pages/RecruiterSignup";
import RecruiterApprovals from "./pages/RecruiterApprovals";
import AdminJobManagement from "./pages/AdminJobManagement";
import AdminApplications from "./pages/AdminApplications";
import AdminInterviews from "./pages/AdminInterviews";
import AdminOffers from "./pages/AdminOffers";
import AdminNotifications from "./pages/AdminNotifications";
import ResetPassword from "./pages/ResetPassword";


function App() {

    return (

        <Routes>

            {/* ============================
                Authentication
            ============================ */}

            <Route
                path="/"
                element={<Login />}
            />

            <Route
                path="/login"
                element={<Login />}
            />

            <Route
                path="/signup"
                element={<Signup />}
            />


            {/* ============================
                Admin
            ============================ */}

            <Route
                path="/admin"
                element={<AdminDashboard />}
            />

            <Route
                path="/admin/users"
                element={<AdminUsers />}
            />

            <Route
                path="/admin/recruiter-approvals"
                element={<RecruiterApprovals />}
            />

            <Route
                path="/admin/jobs"
                element={<AdminJobManagement />}
            />

            <Route
                path="/admin/applications"
                element={<AdminApplications />}
            />

            <Route
                path="/admin/interviews"
                element={<AdminInterviews />}
            />

            <Route
                path="/admin/offers"
                element={<AdminOffers />}
            />

            <Route
                path="/admin/notifications"
                element={<AdminNotifications />}
            />

            <Route
                path="/admin/profile"
                element={<AdminProfile />}
            />


            {/* ============================
                Recruiter
            ============================ */}

            <Route
                path="/recruiter"
                element={<RecruiterDashboard />}
            />

            <Route
                path="/post-job"
                element={<PostJob />}
            />

            <Route
                path="/my-jobs"
                element={<MyJobs />}
            />

            <Route
                path="/applicants/:jobId"
                element={<Applicants />}
            />

            <Route
                path="/scheduled-interviews"
                element={<ScheduledInterviews />}
            />


            {/* ============================
                Candidate
            ============================ */}

            <Route
                path="/candidate"
                element={<CandidateDashboard />}
            />

            <Route
                path="/jobs"
                element={<BrowseJobs />}
            />

            <Route
                path="/profile"
                element={<Profile />}
            />

            <Route
                path="/my-applications"
                element={<MyApplications />}
            />

            <Route
                path="/my-resume"
                element={<MyResume />}
            />

            <Route
                path="/candidate-help"
                element={<CandidateHelp />}
            />

            <Route
                path="/about"
                element={<AboutUs />}
            />

            <Route
                path="/my-offer-letter/:offerId"
                element={<MyOfferLetter />}
            />

            <Route
                path="/my-interviews"
                element={<MyInterviews />}
            />

            <Route
                path="/interview-preparation/:interviewId"
                element={<InterviewPreparation />}
            />

            <Route
                path="/interview-room/:interviewId"
                element={<InterviewRoom />}
            />


            {/* ============================
                Common
            ============================ */}

            <Route
                path="/help"
                element={<Help />}
            />


            {/* ============================
                Recruiter Signup
            ============================ */}

            <Route
                path="/recruiter-signup"
                element={<RecruiterSignup />}
            />

            <Route
    path="/reset-password"
    element={<ResetPassword />}
/>

        </Routes>

    );

}

export default App;