import express from 'express';
import Agentrouter from './routes/agent.route.js';
import BusRouter from './routes/bus.route.js';
import AdminRouter from './routes/admin.route.js';

const app = express();

app.use(express.json());
app.use('/api', Agentrouter);
app.use('/api', BusRouter);
app.use('/api/admin', AdminRouter)

export default app;

