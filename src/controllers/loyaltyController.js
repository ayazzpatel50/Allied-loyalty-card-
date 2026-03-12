import {
  addStampForCustomer,
  getCardByCustomerId,
  markRewardRedeemed
} from "../models/LoyaltyCard.js";

export async function addStampHandler(req, res, next) {
  try {
    const { id } = req.params;
    const card = await addStampForCustomer(id);

    if (card.stamps >= card.stamps_required && !card.reward_redeemed) {
      await markRewardRedeemed(card.id);
      card.reward_redeemed = true;
    }

    res.json({ card });
  } catch (err) {
    next(err);
  }
}

export async function getCardHandler(req, res, next) {
  try {
    const { id } = req.params;
    const card = await getCardByCustomerId(id);
res.json({ card });
  } catch (err) {
    next(err);
  }
}
