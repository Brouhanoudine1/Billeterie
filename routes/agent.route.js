import {
    CreateAgent,
    DeleteAgent,
    GetAgentByID,
    GetAllAgents,
    UpdateAgent
} from "../controllers/agent.controller.js";

import { verifyToken } from "../middlwares/auth.middleware.js";
import { verifyRole } from "../middlwares/verifyRole.middleware.js";
import express from "express";

const router = express.Router();

router.post('/createAgent', verifyToken, verifyRole("admin"), CreateAgent);
router.get('/agents', verifyToken, verifyRole("admin"), GetAllAgents);
router.get('/agent/:id', verifyToken, verifyRole("admin"), GetAgentByID);
router.put('/agents/:id', verifyToken, verifyRole("admin"), UpdateAgent);
router.delete('/agents/:id', verifyToken, verifyRole("admin"), DeleteAgent);

export default router;