const mongoose = require('mongoose');

const connectDB = async (URL) => {
    try {
        mongoose.connect(URL);

        const db = mongoose.connection;

        db.once('open', () => {
            console.log("DB Connected");
        });
    } catch (error) {
        console.log("DB Connection Error: ", error);
    }
}

module.exports = connectDB;