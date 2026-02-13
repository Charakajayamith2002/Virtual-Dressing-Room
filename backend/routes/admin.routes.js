import express from 'express';
import { adminLogin , adminRegister} from '../controllers/adminController.js';

const Router = express.Router();


// login route
Router.post("/login",adminLogin);
Router.post("/register", adminRegister);


export default Router;