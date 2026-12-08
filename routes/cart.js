import express from "express";
import {addToCart,removeItem,updateQuantity,getCart} from "../controllers/cartController.js"

const route = express.Router()

route.post("/add", addToCart)
route.post("/remove", removeItem)
route.post("/update", updateQuantity)
route.get("/show/:id", getCart)

export default route;
