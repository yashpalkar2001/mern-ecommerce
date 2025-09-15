import app from "./app.js"
import env from "dotenv"
env.config({ path: "./config.env" })






app.listen(process.env.Port || 3000, () => {
    console.log(`server running on ${process.env.Port}`)
})