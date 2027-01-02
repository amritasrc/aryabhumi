import express from 'express'
import cors from 'cors'
import 'dotenv/config'
import connectdb from './config/mongodb.js';
import connectCloudinary from './config/cloudinary.js';
import userRouter from './routes/userRoute.js';
import productRouter from './routes/productRoutes.js';
import cartRouter from './routes/cartRoute.js';
import orderRouter from './routes/orderRoute.js';

//app conig
const app = express();
const port = process.env.PORT || 4000;
await connectdb();
await connectCloudinary();

//middlewares
app.use(express.json());
app.use(cors())

//api endpoints
app.use('/api/user', userRouter);
app.use('/api/product', productRouter);
app.use('/api/cart', cartRouter);
app.use('/api/order', orderRouter);

app.get('/', (req, res) => {
    res.json({ message: "API working!" });
})

app.listen(port, () => {
    console.log(`Server listening on ${port}`);

})