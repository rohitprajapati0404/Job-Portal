import { useParams, useNavigate } from "react-router-dom";
import { useState } from "react";
import { applyJob } from "../api";

function Apply() {
  const { jobId } = useParams();
  const navigate = useNavigate();

  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [skills, setSkills] = useState("");
  const [resume, setResume] = useState(null);

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!resume) {
      alert("Please upload resume");
      return;
    }

    const formData = new FormData();
    formData.append("jobId", jobId);
    formData.append("name", name);
    formData.append("email", email);
    formData.append("skills", skills);
    formData.append("resume", resume);

    try {
      await applyJob(formData);
      alert("Application submitted successfully");
      navigate("/applications");
    } catch {
      alert("Failed to apply");
    }
  };

  return (
    <div className="page">
      <h2>Apply for Job</h2>

      <form onSubmit={handleSubmit}>
        <input placeholder="Name" onChange={(e) => setName(e.target.value)} />
        <input placeholder="Email" onChange={(e) => setEmail(e.target.value)} />
        <input
          placeholder="Skills (comma separated)"
          onChange={(e) => setSkills(e.target.value)}
        />

        <input
          type="file"
          accept=".pdf"
          onChange={(e) => setResume(e.target.files[0])}
        />

        <button type="submit">Submit</button>
      </form>
    </div>
  );
}

export default Apply;
