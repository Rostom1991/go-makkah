const { addContact, getContacts } = require("../Controllers/contactController");

const router = require("express").Router();

router.post("/contact", addContact);
router.get("/allContacts", getContacts);

module.exports = router;
