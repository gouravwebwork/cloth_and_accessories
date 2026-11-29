const ordermodel = require("../models/OrderModel");

const orderProduct = async (req, res) => {

    const userId = req.user.id;

   const { customerInfo, cart, totalPrice } = req.body;
const {
  full_Name,
  email,
  phone,
  full_Addreas,
  city,
  state,
  pincode,
} = customerInfo;

if(!full_Name || !email || !phone || !full_Addreas || !city || !state || !pincode){
    return res.status(401).json({
        success: false,
        message: "Please Fill All Fields"
    })
} 
    
   const items = cart.map((item) => {
   return {
        productId: item.id,
        adminId: item.adminId,
        name: item.Name,
        image: item.Image,
        price: item.productPrice,
        quantity: item.quantity,
    };
});


    try {
        await ordermodel.create({
            userId,
            name: full_Name,
            items:items,
            totalPrice:totalPrice,
             shippingAddress: full_Addreas

        });
        res.status(200).json({
            success: true,
            message: " Order confirmed"
        })
       
    } catch (error) {
        
        res.status(500).json({
            success: false,
            message: "Something went wrong on our end"
        });
    }


};

module.exports = {
    orderProduct
};