const express = require("express");
const cors = require("cors");
const axios = require("axios");
const path = require("path");
const dotenv = require("dotenv");
const randomName = require("random-name");

dotenv.config();

const app = express();

app.use(express.json());
app.use(cors());

const PORT = process.env.PORT || 3000;

const PANTRY_API_KEY = process.env.PANTRY_API_KEY;

const PANTRY_API_BASE_URL = `https://getpantry.cloud/apiv1/`;

const PANTRY_BASKET_NAME = process.env.PANTRY_BASKET_NAME;

const PANTRY_URL = `${PANTRY_API_BASE_URL}/pantry/${PANTRY_API_KEY}/basket`;

app.get("/leaderboard", async (req, res) => {
    const basketName = PANTRY_BASKET_NAME;
    try {
        const response = await axios.get(PANTRY_URL + `/${basketName}`);
        const data = await response.data;

        const highScores = data.highScores;

        console.log(highScores);

        res.status(200).json(highScores);
    } catch (e) {
        res.status(500).json({
            message: "Something went wrong",
        });
    }
});

// app.post("/update", async (req, res) => {
//     const basketName = PANTRY_BASKET_NAME;
//     const body = req.body;

//     try {
//         const response = await axios.post(PANTRY_URL + `/${basketName}`, body);
//         const data = response.data;
//         res.status(200).json(data);
//     } catch (e) {
//         res.status(500).json({
//             message: "Something went wrong",
//         });
//     }
// });

app.put("/update", async (req, res) => {
    const basketName = PANTRY_BASKET_NAME;

    const { score } = req.body;

    const newUser = {
        name: randomName(),
        highScore: score,
    };
    try {
        const response = await axios.get(PANTRY_URL + `/${basketName}`);
        const data = response.data;

        let highScores = data.highScores;

        console.log(highScores);

        highScores.push(newUser);

        console.log(highScores);

        highScores.sort((a, b) => b.score - a.score);

        highScores = highScores.slice(0, 10);

        await axios.post(PANTRY_URL + `/${basketName}`, {
            highScores,
        });

        res.status(200).json(highScores);
    } catch (e) {
        console.log(e);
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
