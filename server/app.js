const express = require('express');
const processPayment=require('./routes/paymentRountes');
const connectDB=require('./config/db');
const App=express();
const cors=require('cors');

App.use(cors({
  origin: [
          "http://localhost:5173", 
          "https://devtinderui-4vjs.onrender.com"
          ],
  credentials: true, // Allow cookies or Authorization headers
}));
App.use(express.json());
App.use('/',processPayment);

connectDB().then(()=>{
    console.log('Connected to MongoDB');
    App.listen(process.env.PORT || 3000,()=>{
        console.log('Server is running on port 3000');
    });
}).catch((err)=>{
    console.error('Failed to connect to MongoDB', err);
});

