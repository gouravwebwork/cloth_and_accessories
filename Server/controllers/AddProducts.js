const productModel = require("../models/productModel");
const orderModel = require("../models/OrderModel");

const addProduct = async (req, res) => {
    const { productName,
        productPrice,
        productCategory,
        productDescription,
        productStock,
    } = req.body;

    const productImage = req.file?.path;

    if (!productName || !productPrice
        || !productCategory || !productDescription
        || !productStock || !productImage) {
        return res.status(401).json({
            success: false,
            message: "Fill all fields",
        });
    }

    try {

        await productModel.create({
            adminId: req.admin.id,
            productName,
            productPrice,
            productCategory,
            productDescription,
            productStock,
            productImage,
        });
        return res.status(200).json({
            success: true,
            message: "Product add successfully",
        });
    } catch (error) {
        return res.status(402).json({
            success: false,
            message: "Something is wrong ! Try again after some time",
        });
    }
}


const getProducts = async (req, res) => {
    try {
        const products = await productModel.find();
        res.status(200).json({
            success: true,
            products
        });
    } catch (error) {
        res.status(500).json({
            success: false,
            message: error.message
        });
    }
}

const adminProducts = async (req, res) => {
    try {

        const products = await productModel.find({
            adminId: req.admin.id
        });

        res.status(200).json({
            success: true,
            products: products
        });

    } catch (error) {


        res.status(500).json({
            success: false,
            message: "Something went wrong"
        });
    }
};

const adminTotalOrders = async (req, res) => {
    try {
        const totalOrder = await orderModel.countDocuments({
            "items.adminId": req.admin.id
        })
     
        res.status(200).json({
            success: true,
            message: "everthing is ok",
            totalOrders: totalOrder,
        })
    } catch (error) {
        console.log(error);
        res.status(200).json({
            success: false,
            message: "something is wrong"
        })
    }

}

const adminTotalUsers = async (req, res) => {
    try {
        const users = await orderModel.distinct("userId", {
            "items.adminId": req.admin.id,
        });
        res.status(200).json({
            success: true,
            message: "done",
            users: users,
        })
    } catch (error) {
        res.status(400).json({
            success: false,
            message: "Something is wrong",
        })
    }
}

const adminTotalRevenue = async (req, res) => {
    try {

        const orders = await orderModel.find({
            "items.adminId": req.admin.id,
        });

        let revenue = orders.reduce((total, order) => {

            return total + order.items.reduce((itemTotal, item) => {

                if (item.adminId.toString() === req.admin.id) {
                    return itemTotal + (item.price * item.quantity);
                }

                return itemTotal;

            }, 0);

        }, 0);

        return res.status(200).json({
            success: true,
            message: "done",
            revenue: revenue,
        });

    } catch (error) {

        console.log(error);

        return res.status(500).json({
            success: false,
            message: "Something is wrong",
        });
    }
};

const homeProducts = async (req, res) => {
    try {
        const products = await productModel.find().limit(5);

        res.status(200).json(products);

    } catch (error) {
        res.status(500).json({
            message: error.message
        });
    }
};

const recentOrder = async(req, res)=>{
    try{
        const recentOrders = await orderModel.find({
            "items.adminId": req.admin.id
        }).sort({createdAt: -1}).limit(3);

        res.status(200).json({
            success: true,
            message:"Recent Orders",
            orders: recentOrders,
        });
    } catch(error){
      res.status(401).json({
        success: false,
        message: "Something is Wrong",
      });
    }
}

module.exports = { addProduct, getProducts, adminProducts, adminTotalOrders, 
    adminTotalUsers, adminTotalRevenue, homeProducts, recentOrder };