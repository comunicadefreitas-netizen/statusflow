import express, { Express, Request, Response } from 'express';
import cors from 'cors';
import dotenv from 'dotenv';
import { createServer } from 'http';
import { Server as SocketIOServer } from 'socket.io';

dotenv.config();

const app: Express = express();
const httpServer = createServer(app);
const io = new SocketIOServer(httpServer, {
  cors: {
    origin: process.env.FRONTEND_URL || 'http://localhost:3000',
    methods: ['GET', 'POST'],
  },
});

const PORT = process.env.PORT || 5000;

// Middleware
app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ limit: '50mb', extended: true }));

// Health check
app.get('/health', (req: Request, res: Response) => {
  res.json({ status: 'OK', timestamp: new Date().toISOString() });
});

// Socket.io connection
io.on('connection', (socket) => {
  console.log('🔌 New client connected:', socket.id);

  socket.on('disconnect', () => {
    console.log('❌ Client disconnected:', socket.id);
  });

  // Placeholder for operation updates
  socket.on('operation:update', (data) => {
    console.log('📡 Operation update:', data);
    io.emit('operation:updated', data);
  });
});

// Start server
httpServer.listen(PORT, () => {
  console.log(`\n🚀 StatusFlow Backend running on http://localhost:${PORT}`);
  console.log(`📊 Socket.io enabled`);
  console.log(`🔗 CORS enabled from: ${process.env.FRONTEND_URL || 'http://localhost:3000'}\n`);
});

export { app, io };
