import 'dotenv/config'
import postgres from "postgres"
/*
const sql = postgres({
    
}) 

export default sql
*/

const { PGHOST, PGDATABASE, PGUSER, PGPASSWORD } = process.env
const URL = `postgres://${PGUSER}:${PGPASSWORD}@${PGHOST}/${PGDATABASE}?sslmode=require`

export const sql = postgres(URL);