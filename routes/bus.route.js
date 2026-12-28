import { CreateBus, DeleteBus, GetAllBus, GetBusByID, UpdateBus } from "../controllers/bus.controller.js";
import express from 'express';

const router = express.Router();

router.post('/bus', CreateBus);
router.get('/allbus', GetAllBus);
router.get('/bus/:id', GetBusByID);
router.put('/bus/:id', UpdateBus);
router.delete('/bus/:id', DeleteBus);

export default router;