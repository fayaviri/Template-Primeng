import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import { ButtonModule } from 'primeng/button';
import { MessageModule } from 'primeng/message';
import { ToastModule } from 'primeng/toast';
import { MessageService } from 'primeng/api';

import { CardBoxComponent } from '../../../shared/components/card-box/card-box';
import { PageHeaderComponent } from '../../../shared/components/page-header/page-header';

@Component({
  selector: 'app-message-demo',
  standalone: true,
  imports: [CommonModule, ButtonModule, MessageModule, ToastModule, PageHeaderComponent, CardBoxComponent],
  providers: [MessageService],
  templateUrl: './message-demo.html',
  styleUrl: './message-demo.scss'
})
export class MessageDemoComponent {
  constructor(private readonly messageService: MessageService) {}

  showSuccess(): void {
    this.messageService.add({ severity: 'success', summary: 'Guardado', detail: 'Registro guardado correctamente.' });
  }

  showWarn(): void {
    this.messageService.add({ severity: 'warn', summary: 'Atención', detail: 'Revisa los campos pendientes antes de continuar.' });
  }

  showError(): void {
    this.messageService.add({ severity: 'error', summary: 'Error', detail: 'No fue posible completar la operación.' });
  }
}
