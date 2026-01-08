const mysql = require("mysql2");  //Imports the mysql2 package.

const db = mysql.createPool({  //Creates a connection pool
  host: "localhost", // Server Location
  user: "root", // MySql Username
  password: "", // MySql Username
  database: "job_portal"  // MySql Database Name
});

module.exports = db.promise();
