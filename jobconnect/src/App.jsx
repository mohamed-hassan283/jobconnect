import { BrowserRouter, Navigate, Route, Routes } from "react-router-dom";
import Home from "./pages/Home";
import JobListings from "./pages/JobListings";
import JobDetails from "./pages/JobDetails";
import JobSeekerDashboard from "./pages/JobSeekerDashboard";
import EmployerDashboard from "./pages/EmployerDashboard";
import AICareerHelper from "./pages/AICareerHelper";
import LoginRegistration from "./pages/LoginRegistration";
import ProfileSettings from "./pages/ProfileSettings";
import MyApplications from "./pages/MyApplications";

export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/jobs" element={<JobListings />} />
        <Route path="/jobs/:id" element={<JobDetails />} />
        <Route path="/job-details" element={<JobDetails />} />
        <Route path="/dashboard" element={<JobSeekerDashboard />} />
        <Route path="/employer" element={<EmployerDashboard />} />
        <Route path="/ai-helper" element={<AICareerHelper />} />
        <Route path="/auth" element={<LoginRegistration />} />
        <Route path="/profile" element={<ProfileSettings />} />
        <Route path="*" element={<Navigate to="/" replace />} />
        <Route
  path="/my-applications"
  element={<MyApplications />}
/>
      </Routes>
    </BrowserRouter>
  );
}