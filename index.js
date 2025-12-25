const express = require('express');
const dotenv = require('dotenv');
const cors = require('cors');
const connectDB = require('./config/db');
const path = require('path');
const fs = require('fs');

dotenv.config();
connectDB();

const app = express();
app.use(cors());
app.use(express.json());

const contactForm = require('./routes/contact/contactRoutes');
const authorization = require('./routes/authorization/authRoutes');
const blogRoutes = require("./routes/blog/blogRoutes");
const roleRoutes = require("./routes/role/rolesRoutes");

app.use('/api',authorization)
app.use('/api',blogRoutes)
app.use('/api',contactForm)
app.use('/api',roleRoutes)

// app.use('/api',roleRoutes)







const startServer = async () => {
  try {
    await connectDB();
    const PORT = process.env.PORT
    app.listen(PORT, () => console.log(`🚀 Server running on http://localhost:${PORT}`));
  } catch (error) {
    console.error('❌ Error connecting to the database:', error);
    process.exit(1);
  }
};

startServer();
  
