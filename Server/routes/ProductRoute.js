const express = require("express");
const middlewear = require("../MiddleWear/adminMiddlewear");
const userMiddleWear = require("../MiddleWear/authMiddle");
const { addProduct, getProducts, adminProducts, adminTotalOrders,
  adminTotalUsers, adminTotalRevenue, homeProducts, recentOrder } = require("../controllers/AddProducts");
const upload = require("../MiddleWear/multer");

const routes = express.Router();

routes.post(
  "/",
  middlewear,
  upload.single("productImage"),
  addProduct
);

routes.get("/home", homeProducts);

routes.get(
  "/accessories",
  userMiddleWear,
  getProducts
);
routes.get(
  "/adminproducts",
  middlewear,
  adminProducts
);

routes.get(
  "/users",
  middlewear,
  adminTotalUsers);

routes.get(
  "/adminTotalOrders",
  middlewear,
  adminTotalOrders);

routes.get(
  "/revenue",
  middlewear,
  adminTotalRevenue);

  routes.get("/recentOrder", middlewear, recentOrder);

module.exports = routes;