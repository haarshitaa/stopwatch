const mongoose = require('mongoose');

mongoose.connect("mongodb+srv://harshita_db_user:newpassword@practice.buustqy.mongodb.net/time");

const dbSchema = mongoose.model("Time",{
    date: Date,
    time: Number
})

module.exports = {dbSchema};