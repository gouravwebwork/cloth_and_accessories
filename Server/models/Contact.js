const mongoose = require("mongoose");

const contactSchema = new mongoose.Schema({
    name: {
        type: String,
        required : true
    },
    email: String
});

const contact = mongoose.model("contact", contactSchema);

module.exports = contact;