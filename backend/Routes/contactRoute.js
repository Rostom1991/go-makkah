const { addContact } = require("../Controllers/contactController");

const router = require("express").Router();

router.post("/contact", addContact);

module.exports = router;
