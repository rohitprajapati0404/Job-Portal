const express = require("express"); //Imports the Express framework.
const cors = require("cors");  //Imports CORS (Cross-Origin Resource Sharing) middleware.

const logger = require("./middleware/logger");  //Imports your custom logger middleware.
const errorHandler = require("./middleware/errorHandler"); //Imports your custom error-handling middleware.

const jobRoutes = require("./routes/jobs"); //Imports routes related to jobs.
const applicationRoutes = require("./routes/applications"); //Imports routes related to job applications.

const app = express(); //Creates an Express application instance.

app.use(cors()); //Enables CORS for all incoming requests.
app.use(express.json());  //Built-in Express middleware.
app.use(logger); //Registers your logger middleware.

app.use("/uploads", express.static("uploads")); //Makes the uploads/ folder publicly accessible.

app.use("/api/jobs", jobRoutes); //Any route inside jobs.js automatically gets /api/jobs as prefix.
app.use("/api/applications", applicationRoutes); //Routes inside applications.js are prefixed with /api/applications.

app.use(errorHandler); //Registers error-handling middleware.

app.listen(5000, () => {
  console.log("Server running on port 5000");
});  //Starts the server on port 5000.
