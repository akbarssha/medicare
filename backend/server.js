require("dotenv").config();

const app = require("./app");
const connectDB = require("./config/db.js");


connectDB();

app.listen(3066, () => console.log("Server running on port 3066"));
