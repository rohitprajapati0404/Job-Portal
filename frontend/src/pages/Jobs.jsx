import { useEffect, useState } from "react";
import { getJobs } from "../api";
import JobCard from "../components/JobCard";
import Loader from "../components/Loader";

function Jobs() {
  const [jobs, setJobs] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    getJobs()
      .then((data) => {
        setJobs(data);
        setLoading(false);
      })
      .catch(() => {
        alert("Failed to load jobs");
        setLoading(false);
      });
  }, []);

  if (loading) return <Loader />;

  return (
    <div className="page">
      <h2>Available Jobs</h2>

      {jobs.length === 0 && <p>No jobs found</p>}

      {jobs.map((job) => (
        <JobCard key={job.id} job={job} />
      ))}
    </div>
  );
}

export default Jobs;
