const mongoose = require("mongoose");
const mongoURL = "mongodb://localhost:27017/hospital";
mongoose.connect(mongoURL, {
    useNewUrlParser: true,
    useUnifiedTopology: true
});
const db = mongoose.connection;

module.exports = db;


