import {
    CreateBus,
    DeleteBus,
    GetAllBus,
    GetBusByID,
    UpdateBus
} from "../controllers/bus.controller.js";

import { verifyToken } from "../middlwares/auth.middleware.js";
import { verifyRole } from "../middlwares/verifyRole.middleware.js";
import express from "express";

const router = express.Router();

router.post('/bus', verifyToken, verifyRole("admin"), CreateBus);
router.get('/allbus', verifyToken, verifyRole("admin"), GetAllBus);
router.get('/bus/:id', verifyToken, verifyRole("admin"), GetBusByID);
router.put('/bus/:id', verifyToken, verifyRole("admin"), UpdateBus);
router.delete('/bus/:id', verifyToken, verifyRole("admin"), DeleteBus);

export default router;