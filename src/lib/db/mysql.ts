import mysql from 'mysql2/promise'

// Singleton pool — reused across requests in the same process
let pool: mysql.Pool | null = null

export function getMysqlPool(): mysql.Pool {
  if (!pool) {
    pool = mysql.createPool({
      host: process.env.MYSQL_HOST ?? 'localhost',
      port: Number(process.env.MYSQL_PORT ?? 3306),
      user: process.env.MYSQL_USER ?? 'root',
      password: process.env.MYSQL_PASSWORD ?? '',
      database: process.env.MYSQL_DATABASE ?? 'nextjs_starter',
      waitForConnections: true,
      connectionLimit: 10,
      queueLimit: 0,
      timezone: '+00:00',
    })
  }
  return pool
}

// Helper: run a query and return typed rows
export async function query<T = mysql.RowDataPacket>(
  sql: string,
  params?: unknown[],
): Promise<T[]> {
  const db = getMysqlPool()
  const [rows] = await db.execute<mysql.RowDataPacket[]>(sql, params)
  return rows as T[]
}

// Helper: run a mutation and return result metadata
export async function execute(
  sql: string,
  params?: unknown[],
): Promise<mysql.ResultSetHeader> {
  const db = getMysqlPool()
  const [result] = await db.execute<mysql.ResultSetHeader>(sql, params)
  return result
}
