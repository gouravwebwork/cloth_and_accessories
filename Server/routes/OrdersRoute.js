const express = require('express');
const middlewear = require('../MiddleWear/authMiddle')
const {orderProduct} = require('../controllers/orderController');

const router = express.Router();

router.post('/Product',middlewear, orderProduct);

module.exports = router;