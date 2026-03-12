import { getCustomers, getCustomerById } from "../models/Customer.js";
import { sendSms } from "../services/smsService.js";
import { sendEmail } from "../services/emailService.js";
import { logMessage } from "../models/MessageLog.js";

export async function sendBroadcastHandler(req, res, next) {
  try {
    const { channel, message } = req.body;
    const customers = await getCustomers();

    for (const customer of customers) {
      if (channel === "sms" && customer.opted_in_sms && customer.phone) {
        await sendSms(customer.phone, message);
        await logMessage(customer.id, "sms", message);
      }
      if (channel === "email" && customer.opted_in_email && customer.email) {
        await sendEmail(customer.email, "Vape Loyalty Update", message);
        await logMessage(customer.id, "email", message);
      }
    }

    res.json({ sentTo: customers.length });
  } catch (err) {
    next(err);
  }
}

export async function sendSingleHandler(req, res, next) {
  try {
    const { id } = req.params;
    const { channel, message } = req.body;
    const customer = await getCustomerById(id);

    if (!customer) {
      return res.status(404).json({ error: "Customer not found" });
    }

    if (channel === "sms" && customer.opted_in_sms && customer.phone) {
      await sendSms(customer.phone, message);
      await logMessage(customer.id, "sms", message);
    }

    if (channel === "email" && customer.opted_in_email && customer.email) {
      await sendEmail(customer.email, "Vape Loyalty Update", message);
      await logMessage(customer.id, "email", message);
    }

    res.json({ success: true });
  } catch (err) {
    next(err);
  }
}
