import Cart from "../models/Cart.js"

export const addToCart = async(req,res)=> {
    try{
        const {userId,productId} = req.body;

        let cart = await Cart.findOne({userId})
        

        if(!cart) {
            cart = new Cart({userId, items: [     //create without saving 
                {productId, quantity: 1}
            ]})

        } else{
          const item = cart.items.find( i=> i.productId.toString()=== productId)
        

        if(item) {
            item.quantity +=1;
        } else{
            cart.items.push({productId, quantity:1})
        }
    }
        await cart.save();
        res.json({
            message: "product added to cart  successfully",
            cart
        })



    }catch(error) {
        console.error("Server Error",error)
    }
}

export const removeItem = async(req,res)=> {
    try{
        const{userId,productId} = req.body;
        

       const  cart = await Cart.findOne({userId})

        if(!cart) {
            return res.status(400).json({message: "cart not found"})
        }


        cart.items = cart.items.filter(i=> i.productId.toString ()!== productId)

        await cart.save();
        res.json({
            message: "Item removed from cart",
            cart
        })

    }catch(error) {
        res.status(500).json({message: "Server Error",error})
    }
}

export const updateQuantity = async(req,res)=> {
    try{
        const{userId, productId,quantity} = req.body;

        const cart = await Cart.findOne({userId})

        if(!cart) {
            return res.status(404).json({message: "cart not found"})
        }
        const item = cart.items.find(i=> i.productId.toString()===productId)

        if(!item) {
            return res.status(404).json({message: "item not found in cart"})
        }
        item.quantity=quantity;

        await cart.save();
        res.json({
            message: "item quantity updated",
            cart
        })

    }catch(error){
        res.status(500).json({message: "Server Error",error})
    }
}

export const getCart = async(req,res)=> {
    try{

    const{userId} = req.params;

    const cart = await Cart.findOne({userId}).populate("items.productId")  //populate is used to get productId from items
    
    if(!cart) {
        return res.status(404).json({message: "cart not found"})
    }

    res.status(200).json( cart)
}catch(error) {
    res.status(500).json({message:"Server Error",error})
}

}