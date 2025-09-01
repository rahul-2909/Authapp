const mongoose = require("mongoose");
require('dotenv').config();

exports.connect = () => {
    mongoose.connect(process.env.MONGODB_URL, {
        useNewUrlParser: true,
        // useUnfiedtopology: true,
    })
        .then(() => console.log("db conected successfully"))
        .catch((err) => {
            console.log("DB connection Issues");
            console.log(err);
            process.exit(1);
        });
}

