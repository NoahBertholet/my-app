import { drizzle } from 'drizzle-orm/node-postgres'
import { Pool } from 'pg'

// Le pool ne se connecte qu'à la première requête : le build (sans base) fonctionne
const pool = new Pool({ connectionString: process.env.DATABASE_URL })

export const db = drizzle({ client: pool })
