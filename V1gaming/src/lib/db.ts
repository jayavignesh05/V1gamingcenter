import mysql from 'mysql2/promise';

const rawUrl = process.env.DATABASE_URL || 'mysql://tZDcGscpTcnseS5.root:qUbFv8g1jZ7OXxhL@gateway01.ap-southeast-1.prod.aws.tidbcloud.com:4000/gaming_center';
const baseUri = rawUrl.split('?')[0];

const globalForDb = global as unknown as { pool: mysql.Pool | undefined };

export const pool =
  globalForDb.pool ??
  mysql.createPool({
    uri: baseUri,
    ssl: {
      rejectUnauthorized: true,
    },
    waitForConnections: true,
    connectionLimit: 10,
    queueLimit: 0,
  });

if (process.env.NODE_ENV !== 'production') globalForDb.pool = pool;

export async function initDb() {
  const query = `
    CREATE TABLE IF NOT EXISTS reservations (
      id            INT AUTO_INCREMENT PRIMARY KEY,
      customer_name VARCHAR(255) NOT NULL,
      phone_number  VARCHAR(50)  NOT NULL,
      booking_date  DATE         NOT NULL,
      time_slot     VARCHAR(100) NOT NULL,
      console_id    VARCHAR(50)  NOT NULL,
      station_id    VARCHAR(20)  NOT NULL DEFAULT 'Station 1',
      players       INT          NOT NULL DEFAULT 1,
      zone_type     VARCHAR(100) NOT NULL DEFAULT 'PS5 Zone',
      station_name  VARCHAR(100) NULL,
      created_at    TIMESTAMP    DEFAULT CURRENT_TIMESTAMP,
      UNIQUE KEY unique_station_booking (booking_date, console_id, station_id, time_slot)
    ) AUTO_ID_CACHE = 1;
  `;
  try {
    await pool.query(query);
    console.log("Reservations table initialized with AUTO_ID_CACHE = 1.");
    
    try {
      await pool.query("ALTER TABLE reservations ADD COLUMN zone_type VARCHAR(100) NOT NULL DEFAULT 'PS5 Zone'");
      console.log("Reservations table altered successfully: added zone_type column.");
    } catch (alterErr: any) {
      if (alterErr.code !== 'ER_DUP_COLUMN_NAME' && alterErr.code !== 'ER_DUP_FIELDNAME' && alterErr.errno !== 1060) {
        console.warn("Alter table reservations warning (zone_type):", alterErr.message);
      }
    }

    try {
      await pool.query("ALTER TABLE reservations ADD COLUMN station_id VARCHAR(20) NOT NULL DEFAULT 'Station 1'");
      console.log("Reservations table altered successfully: added station_id column.");
    } catch (alterErr: any) {
      if (alterErr.code !== 'ER_DUP_COLUMN_NAME' && alterErr.code !== 'ER_DUP_FIELDNAME' && alterErr.errno !== 1060) {
        console.warn("Alter table reservations warning (station_id):", alterErr.message);
      }
    }

    try {
      await pool.query("ALTER TABLE reservations ADD COLUMN station_name VARCHAR(100) NULL");
      console.log("Reservations table altered successfully: added station_name column.");
    } catch (alterErr: any) {
      if (alterErr.code !== 'ER_DUP_COLUMN_NAME' && alterErr.code !== 'ER_DUP_FIELDNAME' && alterErr.errno !== 1060) {
        console.warn("Alter table reservations warning (station_name):", alterErr.message);
      }
    }
  } catch (err) {
    console.error("Error initializing reservations table:", err);
  }
}

initDb();

export default pool;
