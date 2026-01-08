const BASE_URL = "http://localhost:5000/api";

// Fetch all jobs
export const getJobs = async () => {
  const res = await fetch(`${BASE_URL}/jobs`);
  return res.json();
};

// Apply for job (resume upload)
export const applyJob = async (formData) => {
  const res = await fetch(`${BASE_URL}/applications`, {
    method: "POST",
    body: formData,
  });
  return res.json();
};

// Fetch all applications
export const getApplications = async () => {
  const res = await fetch(`${BASE_URL}/applications`);
  return res.json();
};

// Search applications by skill
export const searchApplications = async (skill) => {
  const res = await fetch(
    `${BASE_URL}/applications/search?skill=${skill}`
  );
  return res.json();
};
