import {Observable} from 'rxjs';
import {io, Socket} from 'socket.io-client';
import {Injectable} from '@angular/core';

@Injectable({
  providedIn: 'root'
})
export class SocketService {
  private socket: Socket | null = null;
  private readonly SERVER_URL = 'https://chat-server-u9q0.onrender.com';

  /** connexion manuelle */
  connect(): void {
    if (!this.socket) {
      console.log('📡 Connexion au serveur Socket.IO...');
      this.socket = io(this.SERVER_URL, { transports: ['websocket'],
      withCredentials: true
      });

      this.socket.on('connect', () => {
        console.log('✅ Connecté au serveur avec id :', this.socket?.id);
      });

      this.socket.on('disconnect', (reason) => {
        console.log('❌ Déconnecté :', reason);
      });
    }
  }

  newUser(pseudo: string) {
    this.socket?.emit('newUser', pseudo);
  }

  sendMessage(message: string) {
    this.socket?.emit('message', message);
  }

  onMessage(): Observable<any> {
    return new Observable(observer => {
      this.socket?.on('message', (data) => observer.next(data));
    });
  }
  /** Écouter la liste des utilisateurs */
  onAllUsers(): Observable<string[]> {
    return new Observable(observer => {
      this.socket?.on('allUsers', (users) => observer.next(users));
    });
  }

  /** Nouvel utilisateur */
  onNewUser(): Observable<{ pseudo: string; message: string; status: number }> {
    return new Observable(observer => {
      this.socket?.on('newUser', (data) => observer.next(data));
    });
  }

  /** Déconnexion utilisateur */
  onLogout(): Observable<{ pseudo: string; message: string; status: number }> {
    return new Observable(observer => {
      this.socket?.on('logout', (data) => observer.next(data));
    });
  }

  /** Déconnecter proprement le socket */
  disconnect(): void {
    if (this.socket) {
      this.socket.disconnect();
      this.socket = null;
    }
  }
}
