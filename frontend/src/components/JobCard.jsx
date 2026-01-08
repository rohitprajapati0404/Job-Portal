import { Link } from "react-router-dom";

function JobCard({ job }) {
  return (
    <div className="job-card">
      <h3>{job.title}</h3>
      <p><b>Company:</b> {job.company}</p>
      <p><b>Skills:</b> {job.skills}</p>

      <Link to={`/apply/${job.id}`}>
        <button>Apply</button>
      </Link>
    </div>
  );
}

export default JobCard;
