require("dotenv").config();


const express = require("express");
const path = require("path");
const PORT = process.env.PORT;


const app = express();

app.use(express.json());

app.use((req, res, next) => {
    console.log(`${req.url} ${req.method} ${new Date()}`);
    next();
});

app.use(express.static(path.join(__dirname, "public" )));

app.get('/', (req, res) => {
    res.send("My Week 2 API")
});

app.post('/user', (req, res) => {
    const {name, email} = req.body;

    if (!name || !email) {
        return res.status(400).json({
            "error": "Missing fields"
        });
    }
    res.send(`Hello, ${name}`);
});

app.get('/user/:id', (req, res) => {
    const id = req.params.id;
    res.send(`User ${id} profile`)
});

app.listen(PORT, ()=> {
    console.log(`My Week 2 API Listening at http://localhost:${PORT}`)
});

