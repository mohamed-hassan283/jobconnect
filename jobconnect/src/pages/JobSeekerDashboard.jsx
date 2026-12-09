import { Link } from "react-router-dom";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";

const APPLICATIONS = [
  {
    role: "Software Engineering Intern",
    company: "Safaricom PLC",
    location: "Nairobi",
    date: "04 Dec 2026",
    status: "Shortlisted",
  },
  {
    role: "Junior Data Analyst",
    company: "KCB Group",
    location: "Nairobi",
    date: "01 Dec 2026",
    status: "Under Review",
  },
  {
    role: "Product Support Trainee",
    company: "Cellulant Kenya",
    location: "Nairobi",
    date: "27 Nov 2026",
    status: "Accepted",
  },
  {
    role: "IT Support Attachment",
    company: "Twiga Foods",
    location: "Thika",
    date: "22 Nov 2026",
    status: "Pending",
  },
  {
    role: "Graduate QA Analyst",
    company: "Britam Kenya",
    location: "Nairobi",
    date: "15 Nov 2026",
    status: "Rejected",
  },
];

function StatusBadge({ status }) {
  if (status === "Shortlisted") {
    return (
      <span
        role="status"
        className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-success-container text-on-success-container text-xs font-semibold"
      >
        <span className="w-1.5 h-1.5 rounded-full bg-success" aria-hidden="true" />
        Shortlisted
      </span>
    );
  }
  if (status === "Under Review") {
    return (
      <span
        role="status"
        className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-info-container text-on-info-container whitespace-nowrap text-xs font-semibold"
      >
        <span className="w-1.5 h-1.5 rounded-full bg-info" aria-hidden="true" />
        Under Review
      </span>
    );
  }
  if (status === "Accepted") {
    return (
      <span
        role="status"
        className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-secondary text-on-secondary text-xs font-semibold"
      >
        <span className="material-symbols-outlined text-xs" aria-hidden="true">
          check_circle
        </span>
        Accepted
      </span>
    );
  }
  if (status === "Pending") {
    return (
      <span
        role="status"
        className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-warning-container text-on-warning-container text-xs font-semibold"
      >
        <span className="w-1.5 h-1.5 rounded-full bg-warning" aria-hidden="true" />
        Pending
      </span>
    );
  }
  return (
    <span
      role="status"
      className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-error-container text-on-error-container text-xs font-semibold"
    >
      <span className="w-1.5 h-1.5 rounded-full bg-error" aria-hidden="true" />
      Rejected
    </span>
  );
}

export default function JobSeekerDashboard() {
  return (
    <div className="bg-surface text-on-surface min-h-screen flex flex-col">
      <Navbar variant="profile" />

      <main className="flex-1 bg-surface-container-low py-8 lg:py-10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col gap-8">
          <section className="bg-surface border border-outline-variant rounded-xl p-6 shadow-sm flex flex-col md:flex-row md:items-center justify-between gap-6">
            <div className="flex items-center gap-4">
              <img
                src="https://lh3.googleusercontent.com/aida/ALJJyrA_ggqVC_Y6QfuP4P1iqmYf3yiD2RYR6tBKEemvqXyRJ_hdkD7d5nt-xbXxUwZAU0yHcRqoonLp0T4Wandd8d5gjg122Qo7tw9L-1dUjceQAykCkbL63wt7VCjRvHIvAtYruQWcAN5pBX1tre5hbe-IhOfSDVhSLzyG5kd0H-XXjz2XrOM8p6aQKmyJvs5Pe2gAxbeKCM3D754MFYgUROzmDbstXusIiiKkgdxNkYAOZkxByvIcg0eT"
                alt="Wanjiku Kamau portrait"
                className="w-16 h-16 rounded-full object-cover border border-outline-variant shrink-0"
              />
              <div>
                <h1 className="font-headline text-2xl font-bold text-on-surface">
                  Welcome back, Wanjiku Kamau
                </h1>
                <p className="text-sm text-on-surface-variant mt-0.5">
                  BSc Computer Science Graduate · University of Nairobi · Profile 90% complete
                </p>
              </div>
            </div>
            <div className="flex flex-wrap items-center gap-3">
              <Link
                to="/profile"
                className="inline-flex items-center justify-center px-4 py-2 rounded bg-surface border border-primary text-primary hover:bg-surface-container-low text-sm font-semibold"
              >
                Edit Profile
              </Link>
              <Link
                to="/jobs"
                className="inline-flex items-center justify-center px-4 py-2 rounded bg-primary text-on-primary hover:bg-secondary text-sm font-semibold"
              >
                Browse Jobs
              </Link>
            </div>
          </section>

          <section className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            <article className="bg-surface border border-outline-variant rounded-xl p-5 shadow-sm flex flex-col gap-2">
              <div className="flex items-center justify-between">
                <span className="text-sm text-on-surface-variant">Applied Jobs</span>
                <span className="w-9 h-9 rounded bg-surface-container-low text-primary flex items-center justify-center">
                  <span className="material-symbols-outlined text-lg" aria-hidden="true">
                    send
                  </span>
                </span>
              </div>
              <p className="font-headline text-3xl font-bold text-on-surface tabular-nums">5</p>
            </article>

            <article className="bg-surface border border-outline-variant rounded-xl p-5 shadow-sm flex flex-col gap-2">
              <div className="flex items-center justify-between">
                <span className="text-sm text-on-surface-variant">Shortlisted</span>
                <span className="w-9 h-9 rounded bg-success-container text-on-success-container flex items-center justify-center">
                  <span className="material-symbols-outlined text-lg" aria-hidden="true">
                    check_circle
                  </span>
                </span>
              </div>
              <p className="font-headline text-3xl font-bold text-on-surface tabular-nums">2</p>
            </article>

            <article className="bg-surface border border-outline-variant rounded-xl p-5 shadow-sm flex flex-col gap-2">
              <div className="flex items-center justify-between">
                <span className="text-sm text-on-surface-variant">Saved Jobs</span>
                <span className="w-9 h-9 rounded bg-surface-container-low text-primary flex items-center justify-center">
                  <span className="material-symbols-outlined text-lg" aria-hidden="true">
                    bookmark
                  </span>
                </span>
              </div>
              <p className="font-headline text-3xl font-bold text-on-surface tabular-nums">3</p>
            </article>

            <article className="bg-surface border border-outline-variant rounded-xl p-5 shadow-sm flex flex-col gap-2">
              <div className="flex items-center justify-between">
                <span className="text-sm text-on-surface-variant">Profile Views</span>
                <span className="w-9 h-9 rounded bg-surface-container-low text-primary flex items-center justify-center">
                  <span className="material-symbols-outlined text-lg" aria-hidden="true">
                    visibility
                  </span>
                </span>
              </div>
              <p className="font-headline text-3xl font-bold text-on-surface tabular-nums">19</p>
            </article>
          </section>

          <section className="flex flex-col gap-4">
            <div className="flex items-center justify-between">
              <h2 className="font-headline text-xl font-semibold text-on-surface">
                Application Status Tracking
              </h2>
              <span className="text-xs text-on-surface-variant tabular-nums">
                5 active applications
              </span>
            </div>

            <div className="w-full overflow-x-auto bg-surface border border-outline-variant rounded-xl shadow-sm">
              <table className="w-full text-left border-collapse">
                <thead className="bg-surface-container-low border-b border-outline-variant">
                  <tr>
                    <th scope="col" className="px-5 py-3.5 text-xs font-semibold text-on-surface-variant">
                      Role
                    </th>
                    <th scope="col" className="px-5 py-3.5 text-xs font-semibold text-on-surface-variant">
                      Company
                    </th>
                    <th scope="col" className="px-5 py-3.5 text-xs font-semibold text-on-surface-variant">
                      Location
                    </th>
                    <th scope="col" className="px-5 py-3.5 text-xs font-semibold text-on-surface-variant">
                      Applied Date
                    </th>
                    <th scope="col" className="px-5 py-3.5 text-xs font-semibold text-on-surface-variant">
                      Status
                    </th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-outline-variant">
                  {APPLICATIONS.map((app) => (
                    <tr key={app.role + app.company} className="hover:bg-surface-container-low">
                      <td className="px-5 py-4">
                        <Link
                          to="/jobs/1"
                          className="text-sm font-semibold text-primary hover:underline"
                        >
                          {app.role}
                        </Link>
                      </td>
                      <td className="px-5 py-4 text-sm text-on-surface-variant">{app.company}</td>
                      <td className="px-5 py-4 text-sm text-on-surface-variant">{app.location}</td>
                      <td className="px-5 py-4 text-sm text-on-surface-variant tabular-nums">
                        {app.date}
                      </td>
                      <td className="px-5 py-4">
                        <StatusBadge status={app.status} />
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </section>

          <section id="saved" className="flex flex-col gap-4">
            <div className="flex items-center justify-between">
              <h2 className="font-headline text-xl font-semibold text-on-surface">Saved Jobs</h2>
              <Link to="/jobs" className="text-sm font-semibold text-primary hover:underline">
                Find more jobs
              </Link>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5 items-stretch">
              <article className="h-full bg-surface border border-outline-variant rounded-xl p-6 shadow-sm flex flex-col justify-between gap-4">
                <header className="flex items-start justify-between gap-3">
                  <div>
                    <h3 className="font-headline text-lg font-semibold text-on-surface">
                      Graduate Trainee — Finance
                    </h3>
                    <p className="text-sm text-on-surface-variant">Equity Bank Kenya · Nairobi</p>
                  </div>
                  <button
                    type="button"
                    aria-label="Unsave job"
                    className="w-9 h-9 rounded border border-primary bg-surface-container-low text-primary flex items-center justify-center shrink-0"
                  >
                    <span
                      className="material-symbols-outlined text-lg"
                      style={{ fontVariationSettings: "'FILL' 1" }}
                      aria-hidden="true"
                    >
                      bookmark
                    </span>
                  </button>
                </header>
                <footer className="flex items-center justify-between pt-3 border-t border-outline-variant">
                  <span className="text-xs text-on-surface-variant tabular-nums">
                    Deadline: 18 Jan 2027
                  </span>
                  <Link
                    to="/jobs/2"
                    className="px-4 py-2 rounded bg-primary text-on-primary hover:bg-secondary text-xs font-semibold"
                  >
                    Apply Now
                  </Link>
                </footer>
              </article>

              <article className="h-full bg-surface border border-outline-variant rounded-xl p-6 shadow-sm flex flex-col justify-between gap-4">
                <header className="flex items-start justify-between gap-3">
                  <div>
                    <h3 className="font-headline text-lg font-semibold text-on-surface">
                      Supply Chain Attachment
                    </h3>
                    <p className="text-sm text-on-surface-variant">M-KOPA Solar · Mombasa</p>
                  </div>
                  <button
                    type="button"
                    aria-label="Unsave job"
                    className="w-9 h-9 rounded border border-primary bg-surface-container-low text-primary flex items-center justify-center shrink-0"
                  >
                    <span
                      className="material-symbols-outlined text-lg"
                      style={{ fontVariationSettings: "'FILL' 1" }}
                      aria-hidden="true"
                    >
                      bookmark
                    </span>
                  </button>
                </header>
                <footer className="flex items-center justify-between pt-3 border-t border-outline-variant">
                  <span className="text-xs text-on-surface-variant tabular-nums">
                    Deadline: 30 Jan 2027
                  </span>
                  <Link
                    to="/jobs/3"
                    className="px-4 py-2 rounded bg-primary text-on-primary hover:bg-secondary text-xs font-semibold"
                  >
                    Apply Now
                  </Link>
                </footer>
              </article>
            </div>
          </section>
        </div>
      </main>

      <Footer />
    </div>
  );
}