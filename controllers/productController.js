import mongoose from "mongoose"
import productmodel from "../models/product.js"

export const createproducts = async(req,res)=> {
    try{
        const product = await productmodel.create(req.body)
        res.json({
            message: "product created successfully",
            data: product
        })

    }catch(error){
        console.error("Server Error",error)
    }
}

export const getproducts = async(req,res)=> {
    try{
        const{ search, category} = req.query;

        let filter= {};
        if(search) {
            filter.title = {$regex: search, $options: "i"};
        }


        if(category) {
            filter.category= {$regex: category, $options: "i"}
        }

        const product = await productmodel.find(filter).sort({createdAt: -1})

        res.json({
            success: true,
            data: product
        })

    }catch(error) {
        console.error("Server Error",error)
    }
}

export const updateproducts = async(req,res)=> {
    try{
    const{id} = req.params;
    const{title,description,price,category,stock,image} = req.body;

    if(!mongoose.Types.ObjectId.isValid(id)) {
        return res.status(400).json({
            success: false,
            message: "invalid id"
        })
    }


    const product = await productmodel.findByIdAndUpdate(
        id,
        {title,description,price,category,image,stock},
        {new: true}
    )

    if(!product) {
        return res.status(400).json({
            success: false,
            message: "product not found"
        })
    }

    return res.status(201).json({
        success:true,
        message: "product updated successfully",
        data: product
    })
}catch(error) {
    console.error("Server Error",error)
}    
}

export const deleteproducts= async(req,res)=> {
    try{
    const {id} = req.params;

    if(!mongoose.Types.ObjectId.isValid(id)) {
        return res.status(400).json({
            success: false,
            message: " invalid id"
        })
    }


    const product = await productmodel.findByIdAndDelete(id)

    if(!product) {
        return res.status(404).json({
            success: false,
            message: "product not found"
        })
    }

    return res.status(200).json({
        success: true,
        message: "product deleted successfully",

    })
}catch(error) {
    console.error("Server Error",error)
}
}