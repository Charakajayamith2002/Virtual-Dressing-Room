import mongoose from 'mongoose';

const orderSchema = new mongoose.Schema({
  fullName: { type: String, required: true },
  email: { type: String, required: true },
  address: { type: String, required: true },
  city: { type: String, required: true },
  state: { type: String, required: true },
  zipCode: { type: String, required: true },
  cardholderName: { type: String, required: true },
  creditCardNumber: { type: String, required: true },
  expirationDate: { type: String, required: true },
  cvv: { type: String, required: true },
  totalAmount: { type: Number, required: true },
}, { timestamps: true });

const Order = mongoose.model('placeorder', orderSchema);

export default Order;
