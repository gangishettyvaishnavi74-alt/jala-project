const mongoose = require('mongoose');

const EmployeeSchema = new mongoose.Schema({
    firstName: { type: String, required: true },
    lastName: { type: String, required: true },
    email: { type: String, required: true },
    mobileNo: { type: String, required: true },
    gender: { type: String },
    birthDate: { type: String },
    country: { type: String },
    city: { type: String }
}, { timestamps: true });

module.exports = mongoose.model('Employee', EmployeeSchema);