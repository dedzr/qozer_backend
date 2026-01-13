const express = require("express");
const cors = require("cors");
const axios = require("axios");
const path = require("path");
const dotenv = require("dotenv");

dotenv.config();

const app = express();

app.use(express.json());

const PORT = process.env.PORT || 3000;

const PANTRY_API_KEY = process.env.PANTRY_API_KEY;

const PANTRY_API_BASE_URL = `https://getpantry.cloud/apiv1/`;

const PANTRY_BASKET_NAME = process.env.PANTRY_BASKET_NAME;

const PANTRY_URL = `${PANTRY_API_BASE_URL}/pantry/${PANTRY_API_KEY}/basket`;

app.get("/:basketName", async (req, res) => {
    const { basketName } = req.params;
    try {
        const response = await axios.get(PANTRY_URL + `/${basketName}`);
        const data = response.data;

        res.status(200).json(data);
    } catch (e) {
        res.status(500).json({
            message: "Something went wrong",
        });
    }
});

app.post("/:basketName", async (req, res) => {
    const { basketName } = req.params;
    const body = req.body;

    try {
        const response = await axios.post(PANTRY_URL + `/${basketName}`, body);
        const data = response.data;
        res.status(200).json(data);
    } catch (e) {
        res.status(500).json({
            message: "Something went wrong",
        });
    }
});

app.get("/", (req, res) => {
    res.sendFile(path.join(__dirname, "index.html"));
});

app.listen(PORT, () => {
    console.log(`Server started on port 3000`);
});
