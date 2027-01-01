import express from 'express';
import {
    CreateAdmin,
    DeleteAdmin,
    GetAdminByID,
    GetAllAdmin,
    UpdateAdmin
} from '../controllers/admin.controller.js';

import { verifyToken } from "../middlwares/auth.middleware.js";
import { verifyRole } from "../middlwares/verifyRole.middleware.js";

const router = express.Router();

router.post('/admin', verifyToken, verifyRole("admin"), CreateAdmin);
router.get('/admin', verifyToken, verifyRole("admin"), GetAllAdmin);
router.get('/admin/:id', verifyToken, verifyRole("admin"), GetAdminByID);
router.put('/admin/:id', verifyToken, verifyRole("admin"), UpdateAdmin);
router.delete('/admin/:id', verifyToken, verifyRole("admin"), DeleteAdmin);

export default router;