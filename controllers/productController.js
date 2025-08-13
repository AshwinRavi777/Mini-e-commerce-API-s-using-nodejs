const productModel = require('../models/productModel');
const ProductModel = require('../models/productModel');

//get Products API - /api/v1/products
exports.getProducts = async(req,res,next) => {
    const products = await ProductModel.find({});
    res.json({
        success:true,
        products
    
    })

}

//get Single Product API - /api/v1/product/{id}
exports.getSingleProduct = async(req,res,next) => {
    try {
        const product = await productModel.findById(req.params.id);
    res.json({
        success:true,
        product
    })
    } catch (error) {
        res.status(404).json({
            success:false,
            message:'Unable to get the product for the ID'
        })
    }
  

}