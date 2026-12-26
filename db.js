import pg from "pg";
import dotenv from "dotenv";

dotenv.config();

const con = new pg.Client({ connectionString: process.env.DATABASE_URL });

export default con;
