import express from 'express';
import Agentrouter from './routes/agent.route.js';

const app = express();

app.use(express.json());
app.use('/api', Agentrouter);

export default app;

