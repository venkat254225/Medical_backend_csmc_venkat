require('dotenv').config();
const express = require('express');
const cors = require('cors');
const connectDB = require('./config/db');
const medicinesGetRoutes = require('./routes/medicines/get');
const medicinesPostRoutes = require('./routes/medicines/post');
const medicinesPutRoutes = require('./routes/medicines/put');
const medicinesDeleteRoutes = require('./routes/medicines/delete');


const app = express();

connectDB();

app.use(cors());
app.use(express.json());


app.get('/', (req, res) => {
  res.json({ message: 'API is running' });
});

app.use('/api/medicines', medicinesGetRoutes);
app.use('/api/medicines', medicinesPostRoutes);
app.use('/api/medicines', medicinesPutRoutes);
app.use('/api/medicines', medicinesDeleteRoutes);


const PORT = process.env.PORT || 5000;
app.listen(PORT, () => console.log(`Server running on port ${PORT}`));
