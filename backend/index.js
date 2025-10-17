const express = require("express");
const db = require("./db.js");
const Patient = require("./patient.js");
const app = express();
const cors = require("cors");
app.use(cors());
app.use(express.json());

app.get("/patients", async (req, res) => {
    try {
        const data = await Patient.find();
        console.log("data fetched");
        res.status(200).json(data);
    }
    catch (err) {
        console.log(err);
        res.status(500).json({ error: "internal server error" });
    }
});

app.post("/add-patient", async (req, res) => {
    try {
        const data = req.body;
        const newPatient = new Patient(data);
        const response = await newPatient.save();
        console.log("data saved");
        res.status(200).json(response);
    }
    catch (err) {
        console.log(err);
        res.status(500).json({ error: "internal server error" });
    }
});


app.listen(5000, () => {
    console.log("Server Is Running On Port 5000");
});
