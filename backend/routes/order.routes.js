import express from 'express';
import AuthRequest from '../middleware/authMiddleware.js';
import { createOrder, getAllOrders, updateOrder, deleteOrder } from '../controllers/orderController.js';

const router = express.Router();

// Route to create a new order
router.post('/orders', createOrder);

// Route to get all orders
router.get('/orders', getAllOrders);

// Route to update an order
router.put('/orders/:id', updateOrder);

// Route to delete an order
router.delete('/orders/:id', deleteOrder);

export default router;
