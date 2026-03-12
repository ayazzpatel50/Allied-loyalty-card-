import { query } from "../config/db.js";

export async function createCustomer({ name, email, phone, opted_in_sms, opted_in_email, age_confirmed }) {
  const result = await query(
    `INSERT INTO customers (name, email, phone, opted_in_sms, opted_in_email, age_confirmed)
     VALUES ($1, $2, $3, $4, $5, $6)
     RETURNING *`,
    [name, email, phone, opted_in_sms, opted_in_email, age_confirmed]
  );
  return result.rows[0];
}

export async function getCustomers() {
  const result = await query(`SELECT * FROM customers ORDER BY created_at DESC`);
  return result.rows;
}

export async function getCustomerById(id) {
  const result = await query(`SELECT * FROM customers WHERE id = $1`, [id]);
  return result.rows[0];
}
