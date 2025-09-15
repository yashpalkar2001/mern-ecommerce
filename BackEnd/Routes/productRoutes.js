import express from "express"
import { getAllProduct } from "../Controllers/productController.js"
const router = express.Router()


router.get("/new", getAllProduct)




export default router