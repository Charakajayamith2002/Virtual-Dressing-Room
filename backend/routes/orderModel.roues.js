import express from 'express';
import AuthRequest from '../middleware/authMiddleware.js';
import { createOrderModel, deleteModel, editOrderModel, getAllOrderModels, getPDF } from '../controllers/orderModel.js';
import multer from 'multer';

const Router = express.Router();

const storage = multer.diskStorage({
    destination: (req, file, cd) => {
      cd(null, 'files')
    },
    filename: (req, file, cd) => {
      cd(null, Date.now() + '-' + file.originalname)
    },
  });

  const upload = multer({ storage: storage });

//   const upload = multer({ storage: storage });
// const upload = multer({ dest: 'uploads/' }); 

Router.get('/getpdf/:url',getPDF);
// use middleWare to validate route



Router.use(AuthRequest);

Router.get("/",getAllOrderModels);
Router.post("/add",upload.single('file'),createOrderModel);
Router.delete('/delete/:id',deleteModel);
Router.put("/edit",upload.single('file'),editOrderModel);

export default Router;
