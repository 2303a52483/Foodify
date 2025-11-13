const express = require('express');
const cors = require('cors');
const app = express();
const PORT = 5000;

app.use(cors());
app.use(express.json());

const restaurantRoutes = require('./routes/restaurants');

app.use('/api/restaurants', restaurantRoutes);

app.listen(PORT, () => console.log(`Server running at http://localhost:${PORT}`));
