import express from 'express'
import {AppDataSource} from './config/configuration.js'
import userRoutes from "./routes/UserRoutes.js";
import orderRoutes from "./routes/OrderRoutes.js";
import cors from 'cors'

const app = express()
app.use(express.json())
app.use(cors())
const PORT = process.env.PORT || 3000

app.get('/', (req, res) => {
    res.send('Hello World!')
})

app.use("/api/v1/users", userRoutes)
app.use('/api/v1/orders', orderRoutes)
AppDataSource.initialize()
    .then(() => {
        console.log("DB connected");

        app.listen(PORT, () => {
            console.log(`Server running on port ${PORT}`);
        });
    })
    .catch((error) => console.error(error));
