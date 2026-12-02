import bcrypt from "bcrypt";
import { pool } from "./db.js";

const REQUIRED_ENVS = [
  "SEED_PEMILIK_PASSWORD",
  "SEED_ADMIN_PASSWORD",
  "SEED_PEGAWAI_PASSWORD",
];

const missing = REQUIRED_ENVS.filter((key) => !process.env[key]?.trim());
if (missing.length > 0) {
  console.error(
    `Error: Variabel environment berikut wajib diisi sebelum menjalankan seed: ${missing.join(", ")}`
  );
  process.exit(1);
}

const users = [
  ["Pak Pemilik", "pemilik", process.env.SEED_PEMILIK_PASSWORD, "pemilik"],
  ["Kasir Admin", "admin", process.env.SEED_ADMIN_PASSWORD, "admin"],
  ["Pegawai Cuci", "pegawai", process.env.SEED_PEGAWAI_PASSWORD, "pegawai"],
];

for (const [nama, username, pass, role] of users) {
  const hash = await bcrypt.hash(pass, 10);
  await pool.query(
    `INSERT INTO users (nama, username, password, role)
     VALUES ($1,$2,$3,$4)
     ON CONFLICT (username) DO NOTHING`,
    [nama, username, hash, role]
  );
}

console.log("Seed selesai");
process.exit();
