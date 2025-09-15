import express from "express"
import productRoutes from "./Routes/productRoutes.js"

const app = express()

app.use("/", productRoutes)



export default app