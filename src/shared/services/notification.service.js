import { SocketService } from './socket.service.js';

export class NotificationService {
  static async send(userId, notification) {
    console.log(`Sending notification to user ${userId}:`, notification);
    
    // Broadcast websocket notification
    SocketService.to(`user:${userId}`, 'notification:received', notification);
    
    return true;
  }

  static async broadcast(notification) {
    console.log('Broadcasting notification:', notification);
    SocketService.broadcast('notification:broadcast', notification);
    return true;
  }
}
