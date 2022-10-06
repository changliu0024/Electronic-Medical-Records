import { Injectable } from '@angular/core';
import { Message, MessageService } from 'primeng/api';

@Injectable({
  providedIn: 'root',
})
export class ToastService {
  constructor(private messageService: MessageService) {}

  /**
   * Add a toast message to PrimeNG's MessageService.
   *
   * @param message The message to inject into a toast notification.
   */
  addOne(message: Message) {
    this.messageService.add(message);
  }

  /**
   * Clears all toast notifications.
   */
  clear() {
    this.messageService.clear();
  }

  /**
   * Clears all toast notifications and adds a toast message to PrimeNG's
   * MessageService.
   *
   * @param message The message to inject into a toast notification.
   */
  clearAndAddOne(message: Message) {
    this.clear();
    this.addOne(message);
  }
}
