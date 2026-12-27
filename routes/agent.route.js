import { CreateAgent, DeleteAgent, GetAgentByID, GetAllAgents, UpdateAgent } from "../controllers/agent.controller.js";
import express from 'express';

const router = express.Router();

router.post('/createAgent', CreateAgent);
router.get('/agents', GetAllAgents);
router.get('/agent/:id', GetAgentByID);
router.put('/agents/:id', UpdateAgent);
router.delete('/agents/:id', DeleteAgent)
export default router;