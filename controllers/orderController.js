const orderModel = require('../models/ordermodel');
const productModel = require('../models/productModel');

//Create  Order API - /api/v1/order
exports.createOrder = async(req,res,next)=>{
    const cartItems = req.body;
    const amount = Number(cartItems.reduce((acc,item)=>(acc + item.product.price * item.qty),0)).toFixed(2);
    const status = 'Pending';    
    const order = await orderModel.create({cartItems,amount,status})

    //Updating product stock
    cartItems.forEach(async(items) => {
        const product = productModel.findById(item.product._id);
        product.Stock = product.Stock - item.qty;
        await product.save();
        
    });
    res.json({
        success:true,
        order
    })
}