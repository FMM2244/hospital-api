
import con from "../db.js"
import express from "express";


const patients = express.Router();

patients.get("/", async (req, res) => {
	// res.json("Patients route works");
	let result = await con.query("select * from patients");
	res.json(result.rows);
});

export default patients;