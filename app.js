
import express from 'express'
import { dbConn } from './database/dbConnection.js'
import { globalError } from './src/middleware/globalError.js'
import { pootstrap } from './src/modules/pootstrap.js'
import { AppError } from './src/utils/appError.js'
import dotenv from "dotenv"
import cors from "cors"
dotenv.config()
const app = express()
const port = process.env.PORT || 3000
app.use(cors())
app.use(express.json())
app.use('/uploads',express.static('uploads'))
pootstrap(app)




app.use((req,res,next)=>{
    next (new AppError(`route not found ${req.originalUrl}`,404))
 })
 
app.use(globalError)


app.get('/', (req, res) => res.send('Hello World!'))
app.listen(port, () => console.log(`Example app listening on port ${port}!`))