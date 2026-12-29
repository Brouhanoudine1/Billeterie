import express from 'express';
import { CreateAdmin, DeleteAdmin, GetAdminByID, GetAllAdmin, UpdateAdmin } from '../controllers/admin.controller.js';

const router = express.Router();

router.post('/admin', CreateAdmin);
router.get('/admin', GetAllAdmin);
router.get('/admin/:id', GetAdminByID);
router.put('/admin/:id', UpdateAdmin),
router.delete('/admin/:id', DeleteAdmin);

export default router;