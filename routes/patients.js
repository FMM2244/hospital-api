
import con from "../db.js";
import express from "express";


const patients = express.Router();

patients.get("/api/patients", (req, res) => {
	res.json("Patients route works");
});

export default patients;