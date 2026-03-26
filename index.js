const express = require('express');
const app = express();
const connectDB = require('./config/db');
const dotenv = require('dotenv').config();
const cors = require('cors');
const userRouter = require('./UserApp/Router/userRouter');

app.use(express.json());
app.use(
  cors({
    origin: "*",
  }),
);

connectDB(process.env.MONGO_URL);

app.use("/user", userRouter);

app.listen(process.env.PORT, () => {
    console.log(`Server is running on port ${process.env.PORT}`);
});