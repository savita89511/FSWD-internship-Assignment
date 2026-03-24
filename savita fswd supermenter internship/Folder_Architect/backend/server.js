const express = require('express');
const fs = require('fs');
const cors = require('cors');

const app = express();
app.use(cors());
app.use(express.json());

const BASE_PATH = './folders';

// Create folder
app.post('/create-folder', (req, res) => {
    const { folderName } = req.body;
    const path = `${BASE_PATH}/${folderName}`;

    if (!fs.existsSync(path)) {
        fs.mkdirSync(path);
        res.send("Folder Created");
    } else {
        res.send("Folder Already Exists");
    }
});

// Get folders
app.get('/get-folders', (req, res) => {
    const folders = fs.readdirSync(BASE_PATH);
    res.json(folders);
});

app.listen(5000, () => console.log("Server running on port 5000"));
