const express = require('express');
const router = express.Router();
const fs = require('fs');
const path = require('path');

const filePath = path.join(__dirname, '../data/restaurants.json');

router.get('/', (req, res) => {
    const data = JSON.parse(fs.readFileSync(filePath));
    res.json(data);
});

router.get('/:id', (req, res) => {
    const data = JSON.parse(fs.readFileSync(filePath));
    const restaurant = data.find(r => r.id == req.params.id);
    if (!restaurant) return res.status(404).json({ message: "Not Found" });
    res.json(restaurant);
});

module.exports = router;
