import { query } from "../config/db.js";

export async function createLoyaltyCard(customerId, stampsRequired = 10) {
  const result = await query(
    `INSERT INTO loyalty_cards (customer_id, stamps_required)
     VALUES ($1, $2)
     RETURNING *`,
    [customerId, stampsRequired]
  );
  return result.rows[0];
}

export async function getCardByCustomerId(customerId) {
  const result = await query(
    `SELECT * FROM loyalty_cards WHERE customer_id = $1`,
    [customerId]
  );
  return result.rows[0];
}

export async function addStampForCustomer(customerId) {
  const result = await query(
    `UPDATE loyalty_cards
     SET stamps = stamps + 1,
         last_stamp_at = NOW()
     WHERE customer_id = $1
     RETURNING *`,
    [customerId]
  );
  return result.rows[0];
}

export async function markRewardRedeemed(cardId) {
  await query(
    `UPDATE loyalty_cards SET reward_redeemed = true WHERE id = $1`,
    [cardId]
  );
}
