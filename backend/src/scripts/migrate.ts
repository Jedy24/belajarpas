import "dotenv/config";
import { readFile } from "node:fs/promises";
import { join } from "node:path";
import mysql from "mysql2/promise";

async function run() {
  const connection = await mysql.createConnection({
    host: process.env.DB_HOST || "localhost",
    port: Number(process.env.DB_PORT || 3306),
    user: process.env.DB_USER || "root",
    password: process.env.DB_PASSWORD || "",
    multipleStatements: true,
  });

  try {
    const schema = await readFile(
      join(process.cwd(), "database", "schema.sql"),
      "utf8",
    );
    const seed = await readFile(
      join(process.cwd(), "database", "seed.sql"),
      "utf8",
    );

    console.log("Menjalankan schema database...");
    await connection.query(schema);
    console.log("Mengisi data awal...");
    await connection.query(seed);
    console.log("Migration selesai. Schema dan seed berhasil dijalankan.");
  } finally {
    await connection.end();
  }
}

run().catch((error: unknown) => {
  console.error("Migration gagal:", error);
  process.exitCode = 1;
});
