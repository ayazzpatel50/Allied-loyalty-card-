import { query } from "../config/db.js";

export async function logMessage(customerId, channel, message) {
  const result = await query(
    `INSERT INTO message_logs (customer_id, channel, message)
     VALUES ($1, $2, $3)
     RETURNING *`,
    [customerId, channel, message]
  );
  return result.rows[0];
}
