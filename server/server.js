import express from 'express';
import cors from 'cors'
import 'dotenv/config';
import connectDB from './config/db.js';
import morgan from 'morgan'
import userRoute from './routes/userRoutes.js'

const app = express();
const PORT = 3000;


await connectDB()

app.use(express.json())
app.use(cors())
app.use(express.json())
app.use('/uploads',express.static('uploads'))
app.use(morgan('dev'))

app.use('/api/user',userRoute)


app.get('/', (req,res) => res.send('Server is Live!'))

app.listen(PORT, () => {
    console.log(`Server is Running http://localhost:${PORT}`);  
})