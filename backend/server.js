import express from 'express'
import cors from 'cors'
import 'dotenv/config'
import connectdb from './config/mongodb.js';
import connectCloudinary from './config/cloudinary.js';

//app conig
const app = express();
const port = process.env.PORT || 4000;
connectdb();
connectCloudinary();

//middlewares
app.use(express.json());
app.use(cors())

//api endpoints
app.get('/', (req, res) => {
    res.json({ message: "API working!" });
})

app.listen(port, () => {
    console.log(`Server listening on ${port}`);

})