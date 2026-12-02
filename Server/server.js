
const dns = require('dns');
dns.setServers(['8.8.8.8', '8.8.4.4']);

require('dotenv').config();
const express = require('express');
const cookieParser = require("cookie-parser");
const cors = require('cors');
const connectDB = require('./config/db');
const middlewear = require('./MiddleWear/authMiddle')
const PORT = process.env.PORT || 3000;
const autoRoute = require('./routes/authRoute')
const orderRoute = require("./routes/OrdersRoute");
const ProductRoute = require('./routes/ProductRoute');

const app = express();
const allowedOrigins = [
    "http://localhost:5173",
    "http://localhost:5174"
];

app.use(cors({
    origin: function (origin, callback) {
        if (!origin || allowedOrigins.includes(origin)) {
            callback(null, true);
        } else {
            callback(new Error("Not allowed by CORS"));
        }
    },
    credentials: true
}));
app.use(express.json());
app.use(cookieParser());

app.use("/uploads", express.static("uploads"));

app.get("/", (req, res) =>{
    res.send("hello user")
})

app.use('/api/auth', autoRoute);
app.use("/order", orderRoute);
app.use('/api/product', ProductRoute);
app.use('/api', ProductRoute);

connectDB();

app.listen(PORT, ()=>{
    console.log(`server is running on port ${PORT}`);
});