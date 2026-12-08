import express from "express"
import  {createproducts,getproducts,updateproducts,deleteproducts} from "../controllers/productController.js"

const router = express.Router()

router.post("/add", createproducts )
router.get("/", getproducts)
router.put("/update/:id", updateproducts)
router.delete("/delete/:id", deleteproducts)

export default router;