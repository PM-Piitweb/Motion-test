const express = require('express');
const cors = require('cors');
require('dotenv').config();

const connectDB = require('./config/db'); 

const app = express();
connectDB(); 

app.use(cors());
app.use(express.json());

app.get('/', (req, res) => {
  res.send('API is running');
});

const categoryRoutes = require('./routes/category.routes');
app.use('/api', categoryRoutes);

const productRoutes = require('./routes/product.routes');
app.use('/api', productRoutes);



const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});
