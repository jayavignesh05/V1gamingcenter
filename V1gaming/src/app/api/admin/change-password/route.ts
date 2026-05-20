import { NextRequest, NextResponse } from 'next/server';
import mysql from 'mysql2/promise';
import bcrypt from 'bcryptjs';
import { encrypt, decrypt } from '@/lib/crypto';

const rawUrl = process.env.DATABASE_URL || 'mysql://tZDcGscpTcnseS5.root:qUbFv8g1jZ7OXxhL@gateway01.ap-southeast-1.prod.aws.tidbcloud.com:4000/gaming_center';
const baseUri = rawUrl.split('?')[0];

function encryptedJson(data: unknown, status = 200) {
  return NextResponse.json({ d: encrypt(data) }, { status });
}

function verifySession(request: NextRequest): boolean {
  const sessionCookie = request.cookies.get('admin_session')?.value;
  if (!sessionCookie) return false;
  return sessionCookie === 'super_secret_v1_token_2026';
}

async function getConnection() {
  return await mysql.createConnection({
    uri: baseUri,
    ssl: {
      rejectUnauthorized: true,
    }
  });
}

async function ensureAdminUsersTable(connection: mysql.Connection) {
  await connection.execute(`
    CREATE TABLE IF NOT EXISTS admin_users (
      id INT AUTO_INCREMENT PRIMARY KEY,
      username VARCHAR(255) NOT NULL UNIQUE,
      password_hash VARCHAR(255) NOT NULL,
      created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
    )
  `);

  const [rows] = await connection.execute('SELECT COUNT(*) as count FROM admin_users') as any[];
  const count = rows[0]?.count || 0;

  if (count === 0) {
    const defaultPassword = 'admin123';
    const saltRounds = 10;
    const hashedPassword = await bcrypt.hash(defaultPassword, saltRounds);
    await connection.execute(
      'INSERT INTO admin_users (username, password_hash) VALUES (?, ?)',
      ['admin', hashedPassword]
    );
  }
}

export async function POST(request: NextRequest) {
  let connection;
  try {
    if (!verifySession(request)) {
      return encryptedJson({ error: "Unauthorized. Session invalid or expired." }, 401);
    }

    const envelope = await request.json().catch(() => ({}));
    let body: { username?: string; currentPassword?: string; newPassword?: string };
    try {
      body = decrypt(envelope.d);
    } catch {
      return encryptedJson({ error: "Invalid or tampered payload" }, 400);
    }

    const { username, currentPassword, newPassword } = body;

    if (!username || !currentPassword || !newPassword) {
      return encryptedJson({ error: "Missing required fields" }, 400);
    }

    connection = await getConnection();

    await ensureAdminUsersTable(connection);

    const [rows] = await connection.execute(
      'SELECT password_hash FROM admin_users WHERE username = ?',
      [username]
    ) as any[];

    if (rows.length === 0) {
      return encryptedJson({ error: "User not found" }, 404);
    }

    const dbPasswordHash = rows[0].password_hash;

    const isMatch = await bcrypt.compare(currentPassword, dbPasswordHash);

    if (!isMatch) {
      return encryptedJson({ error: "Incorrect current password" }, 401);
    }

    const saltRounds = 10;
    const newHashedPassword = await bcrypt.hash(newPassword, saltRounds);

    await connection.execute(
      'UPDATE admin_users SET password_hash = ? WHERE username = ?',
      [newHashedPassword, username]
    );

    return encryptedJson({ message: "Password updated successfully!" }, 200);

  } catch (error: unknown) {
    console.error("Change password error:", error);
    return encryptedJson({ error: "Something went wrong" }, 500);
  } finally {
    if (connection) {
      try {
        await connection.end();
      } catch (err) {
        console.error("Error closing connection:", err);
      }
    }
  }
}
