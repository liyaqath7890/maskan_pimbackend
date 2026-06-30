import { Server } from 'socket.io';

class SocketServiceClass {
  constructor() {
    this.io = null;
  }

  init(server) {
    this.io = new Server(server, {
      cors: {
        origin: process.env.CORS_ORIGIN || '*',
        methods: ['GET', 'POST']
      }
    });

    this.io.on('connection', (socket) => {
      console.log('Client connected to Socket.io: ' + socket.id);
      
      socket.on('disconnect', () => {
        console.log('Client disconnected: ' + socket.id);
      });
    });
  }

  broadcast(event, data) {
    if (this.io) {
      this.io.emit(event, data);
    }
  }

  to(room, event, data) {
    if (this.io) {
      this.io.to(room).emit(event, data);
    }
  }
}

export const SocketService = new SocketServiceClass();
