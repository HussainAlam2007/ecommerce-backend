import Address from "../models/Address.js"

export const saveAddress = async(req,res)=> {
    try{
        const addresses = await Address.create(req.body);
        res.json({message: "Address saved successfully",addresses})


    }catch(error) {
        res.status(500).json({message: "Error saving Address", error})
    }
}

export const getAddresses = async(req,res)=> {
    try{
        
        const addresses = await Address.find({
            userId: req.params.userId
        })
        res.json(addresses)

    }catch(error) {
        res.status(500).json({message: "Error Fetching Address",error})
    }
}