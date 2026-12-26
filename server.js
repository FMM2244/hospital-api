import express from "express";
import dotenv from "dotenv";
import con from "./db.js";
import patients from "./routes/patients.js";
import cors from "cors";

let app = express();

app.use(express.json());
app.use(cors());

dotenv.config();
let PORT = process.env.PORT;

app.get("/", (req, res) => {
	res.json("Hospital API is running")
});

app.use("/api/patients", patients);

// console.log("DEBUG: " + PORT);
con.connect().then(() => {
	app.listen(PORT);
})

try {
	await con.query("SELECT 1");
	console.log("Connected to PostgreSQL");
} catch (error) {
	console.log("ERROR: " + error);
}
