import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';
import { SocketService } from '../services/socket';

@Component({
  selector: 'app-chat',
  standalone: true,
  imports: [FormsModule, CommonModule],
  templateUrl: './chat.html',
  styleUrls: ['./chat.css']
})
export class Chat {
  pseudo: string = '';
  message: string = '';
  messages: { pseudo: string; message: string }[] = [];
  users: string[] = [];
  connected: boolean = false;

  constructor(private socketService: SocketService) {}

  /** Rejoindre le chat */
  joinChat() {
    if (this.pseudo.trim() !== '') {
      this.socketService.connect();       // connexion uniquement au clic
      this.socketService.newUser(this.pseudo);
      this.connected = true;

      // abonner aux events après connexion
      this.socketService.onMessage().subscribe((data: any) => {
        this.messages.push({ pseudo: data.pseudo, message: data.message });
      });

      this.socketService.onAllUsers().subscribe((users: string[]) => {
        this.users = users;
      });

      this.socketService.onNewUser().subscribe((data: any) => {
        console.log('🟢 Nouvel utilisateur connecté :', data.pseudo);
      });

      this.socketService.onLogout().subscribe((data: any) => {
        console.log('🔴 Utilisateur déconnecté :', data.pseudo);
      });
    }
  }

  /** Envoyer un message */
  sendMessage() {
    if (this.message.trim() !== '') {
      this.socketService.sendMessage(this.message);
      this.message = '';
    }
  }
}
