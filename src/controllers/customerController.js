import { createCustomer, getCustomers, getCustomerById } from "../models/Customer.js";
import { createLoyaltyCard, getCardByCustomerId } from "../models/LoyaltyCard.js";

export async function createCustomerHandler(req, res, next) {
  try {
    const { name, email, phone, optInSms, optInEmail, ageConfirmed } = req.body;

    if (!ageConfirmed) {
      return res.status(400).json({ error: "You must confirm you are 18+ to join." });
    }

    const customer = await createCustomer({
      name,
      email,
      phone,
      opted_in_sms: !!optInSms,
      opted_in_email: !!optInEmail,
      age_confirmed: !!ageConfirmed
    });

    const card = await createLoyaltyCard(customer.id);

    res.status(201).json({ customer, card });
  } catch (err) {
    next(err);
  }
}

export async function listCustomersHandler(req, res, next) {
  try {
    const customers = await getCustomers();
    res.json(customers);
  } catch (err) {
    next(err);
  }
}

export async function getCustomerDetailHandler(req, res, next) {
  try {
    const { id } = req.params;
    const customer = await getCustomerById(id);
    const card = await getCardByCustomerId(id);
    res.json({ customer, card });
  } catch (err) {
    next(err);
  }
}
