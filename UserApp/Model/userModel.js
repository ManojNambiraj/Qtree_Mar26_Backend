const mongoose = require('mongoose');

const schema = mongoose.Schema({
    name: {type: String, required: true},
    age: {type: Number, required: true},
    mobile: {type: Number, required: false},
    email: {type: String, required: true},
    password: {type: String, required: true},
});

const usermodel = mongoose.model("user", schema);

module.exports = usermodel;

