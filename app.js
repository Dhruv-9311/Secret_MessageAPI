const express = require('express');
const mongoose = require('mongoose');
const userRouter = require('./Router/userRouter');
const app = express();
app.use(express.json());
// Connect to MongoDB
mongoose.connect('mongodb+srv://dhruvrajput9560:Dhruv123@airbnb.u9j8ctf.mongodb.net/',{dbName: 'messages'}).then(() => console.log('database connected')).catch((err) => console.log(err));

app.use('/user', userRouter);
app.listen(3000, () => {
    console.log('Server is running on port 3000');
});

