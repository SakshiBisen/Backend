const mongoose = require("mongoose");

function connectToDB() {
    mongoose.connect("mongodb+srv://sakshibisen108:Rg2HxsBcHKssCU6N@cluster0.dltcbfh.mongodb.net/cohort")
        .then(() => {
            console.log("✅ Connected to MongoDB");
        })
        .catch((err) => {
            console.error("❌ Failed to connect to DB", err);
        });
}

module.exports = connectToDB;
