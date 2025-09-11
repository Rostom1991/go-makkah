const contactModel = require("../Models/contactModel");
const validator = require("validator");

const addContact = async (req, res) => {
  const { name, lastName, phone, email, message } = req.body;

  if (!name || !lastName || !phone || !email || !message) {
    return res.status(400).json({ error: "All fields are required" });
  }
  if (!validator.isEmail(email)) {
    return res.status(400).json({ error: "Email is not valid!" });
  }

  try {
    const contact = await contactModel.create({
      name,
      lastName,
      phone,
      email,
      message,
    });
    if (!contact) {
      res.status(400).json({ error: "Error sending the message" });
    }
    res.status(201).json({ message: "Thank You For Contact Us" });
  } catch {
    res.status(400).json({ error: "error" });
  }
};

const getContacts = async (req, res) => {
  // const user_id = req.user._id;
  const contacts = await contactModel.find({}).sort({ createdAt: -1 });
  res.status(200).json(contacts);
};

module.exports = { addContact, getContacts };
