import { VerifyOTP } from "../controllers/verifyotp.controller.js";
import { CreateAccount, login } from "../controllers/auth.controller.js";
import { ResendOTP } from "../services/resendotp.controller.js";
import express from 'express';

const router = express.Router();

router.post("/account/verify-otp", VerifyOTP);
router.post("/account", CreateAccount);
router.post('/account/resend-otp', ResendOTP)
router.post('/login', login)


export default router;