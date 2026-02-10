require("dotenv").config();
const express = require("express");
const cors = require("cors");

const bfhlRoutes = require("./routes/bfhl");

const app = express();
app.use(cors());
app.use(express.json());

app.use("/", bfhlRoutes);

app.use((err, req, res, next) => {
    res.status(500).json({
        is_success: false,
        official_email: process.env.OFFICIAL_EMAIL,
        error: "Internal Server Error"
    });
});

app.listen(process.env.PORT, () =>{
    console.log("Server is running");
});