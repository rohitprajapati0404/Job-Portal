import { useEffect, useState } from "react";
import { getApplications, searchApplications } from "../api";
import Loader from "../components/Loader";

function Applications() {
  const [applications, setApplications] = useState([]);
  const [search, setSearch] = useState("");
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    loadApplications();
  }, []);

  const loadApplications = async () => {
    const data = await getApplications();
    setApplications(data);
    setLoading(false);
  };

  const handleSearch = async () => {
    const data = await searchApplications(search);
    setApplications(data);
  };

  if (loading) return <Loader />;

  return (
    <div className="page">
      <h2>Applications</h2>

      <input
        placeholder="Search by skill"
        value={search}
        onChange={(e) => setSearch(e.target.value)}
      />
      <button onClick={handleSearch}>Search</button>

      {applications.map((app) => (
        <div key={app.id} className="application-card">
          <p><b>Name:</b> {app.name}</p>
          <p><b>Skills:</b> {app.skills}</p>
          <a href={app.resumeUrl} target="_blank">View Resume</a>
        </div>
      ))}
    </div>
  );
}

export default Applications;
