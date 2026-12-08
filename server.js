import express from "express"
import cors from "cors"
import dotenv from "dotenv"
import connectDB from "./config/db.js"
import routes from "./routes/authRoutes.js"
import productroute from "./routes/productsRoutes.js"
import cartroute from "./routes/cart.js"
import Addressroute from "./routes/address.js"
import Orderroute from "./routes/Order.js" 
dotenv.config();

const app= express()
app.use(cors())
app.use(express.json())
connectDB()

app.use("/api/auth", routes)
app.use("/api/products", productroute)
app.use("/api/cart", cartroute)
app.use("/api/address", Addressroute)
app.use("/api/order", Orderroute)

const port = process.env.PORT || 3001;

app.listen(port,()=> {
    console.log("server running")
})
