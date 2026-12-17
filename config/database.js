const mongoose = require("mongoose");

require('dotenv').config();

exports.dbConnect = () => {
    return mongoose.connect(process.env.DATABASE_URL)
    .then(() => {
        console.log("Database connected successfully");
    })
    .catch((err) => {
        console.log("Database has something error");
        console.error(err);
        process.exit(1);
    })
}