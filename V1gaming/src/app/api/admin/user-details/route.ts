import { NextRequest, NextResponse } from 'next/server';
import mysql from 'mysql2/promise';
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

async function fetchReservations(search: string, date: string) {
  let connection;
  try {
    connection = await getConnection();

    let sql = 'SELECT id, customer_name, phone_number, zone_type, station_id, station_name, booking_date, time_slot FROM reservations WHERE 1=1';
    const params: any[] = [];

    if (search.trim()) {
      const cleanSearch = search.trim();
      const searchLike = `%${cleanSearch}%`;
      
      const isIdSearch = cleanSearch.startsWith('#') || !isNaN(Number(cleanSearch));
      const numericId = cleanSearch.startsWith('#') ? cleanSearch.slice(1) : cleanSearch;
      
      if (isIdSearch && !isNaN(Number(numericId))) {
        sql += ' AND (customer_name LIKE ? OR phone_number LIKE ? OR id = ?)';
        params.push(searchLike, searchLike, Number(numericId));
      } else {
        sql += ' AND (customer_name LIKE ? OR phone_number LIKE ?)';
        params.push(searchLike, searchLike);
      }
    }

    if (date.trim()) {
      const cleanDate = date.trim();
      if (cleanDate.length === 7) {
        // It's a YYYY-MM month filter
        sql += " AND DATE_FORMAT(booking_date, '%Y-%m') = ?";
        params.push(cleanDate);
      } else {
        // It's a YYYY-MM-DD date filter
        sql += " AND DATE(booking_date) = ?";
        params.push(cleanDate);
      }
    }

    sql += ' ORDER BY id DESC';

    const [rows] = await connection.execute(sql, params);
    return rows;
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

export async function GET(request: NextRequest) {
  try {
    if (!verifySession(request)) {
      return encryptedJson({ error: "Unauthorized. Session invalid or expired." }, 401);
    }

    const { searchParams } = new URL(request.url);
    const search = searchParams.get('search') || '';
    const dateParam = searchParams.get('date') || searchParams.get('month') || '';

    const rows = await fetchReservations(search, dateParam);
    return encryptedJson(rows);
  } catch (error) {
    console.error("Database Fetch Error:", error);
    return encryptedJson({ error: "DB Fetch Failed" }, 500);
  }
}

export async function POST(request: NextRequest) {
  try {
    if (!verifySession(request)) {
      return encryptedJson({ error: "Unauthorized. Session invalid or expired." }, 401);
    }

    const envelope = await request.json().catch(() => ({}));
    let body: { search?: string; date?: string; month?: string };
    try {
      body = decrypt(envelope.d);
    } catch {
      return encryptedJson({ error: "Invalid or tampered payload" }, 400);
    }

    const search = body.search || '';
    const dateParam = body.date || body.month || '';

    const rows = await fetchReservations(search, dateParam);
    return encryptedJson(rows);
  } catch (error) {
    console.error("Database Fetch Error:", error);
    return encryptedJson({ error: "DB Fetch Failed" }, 500);
  }
}
