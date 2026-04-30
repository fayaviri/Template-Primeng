import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { MessageService } from 'primeng/api';
import { ButtonModule } from 'primeng/button';
import { DialogModule } from 'primeng/dialog';
import { InputNumberModule } from 'primeng/inputnumber';
import { InputTextModule } from 'primeng/inputtext';
import { TableModule } from 'primeng/table';
import { TagModule } from 'primeng/tag';
import { ToastModule } from 'primeng/toast';

import { CardBoxComponent } from '../../../shared/components/card-box/card-box';
import { PageHeaderComponent } from '../../../shared/components/page-header/page-header';

interface ProductItem {
  id: number;
  code: string;
  name: string;
  price: number;
  status: 'Activo' | 'Inactivo';
}

@Component({
  selector: 'app-crud-demo',
  standalone: true,
  imports: [
    CommonModule,
    FormsModule,
    ButtonModule,
    DialogModule,
    InputNumberModule,
    InputTextModule,
    TableModule,
    TagModule,
    ToastModule,
    PageHeaderComponent,
    CardBoxComponent
  ],
  providers: [MessageService],
  templateUrl: './crud-demo.html',
  styleUrl: './crud-demo.scss'
})
export class CrudDemoComponent {
  dialogVisible = false;
  editing = false;

  products: ProductItem[] = [
    { id: 1, code: 'PRD-001', name: 'Licencia anual', price: 250, status: 'Activo' },
    { id: 2, code: 'PRD-002', name: 'Soporte premium', price: 120, status: 'Activo' },
    { id: 3, code: 'PRD-003', name: 'Módulo reportes', price: 90, status: 'Inactivo' }
  ];

  current: ProductItem = this.createEmpty();

  constructor(private readonly messageService: MessageService) {}

  openNew(): void {
    this.editing = false;
    this.current = this.createEmpty();
    this.dialogVisible = true;
  }

  edit(item: ProductItem): void {
    this.editing = true;
    this.current = { ...item };
    this.dialogVisible = true;
  }

  save(): void {
    if (!this.current.name.trim() || !this.current.code.trim()) {
      this.messageService.add({ severity: 'warn', summary: 'Validación', detail: 'Completa código y nombre.' });
      return;
    }

    if (this.editing) {
      this.products = this.products.map((item) => (item.id === this.current.id ? { ...this.current } : item));
      this.messageService.add({ severity: 'success', summary: 'Actualizado', detail: 'Registro actualizado correctamente.' });
    } else {
      const nextId = Math.max(0, ...this.products.map((item) => item.id)) + 1;
      this.products = [...this.products, { ...this.current, id: nextId }];
      this.messageService.add({ severity: 'success', summary: 'Creado', detail: 'Registro agregado correctamente.' });
    }

    this.dialogVisible = false;
  }

  remove(item: ProductItem): void {
    this.products = this.products.filter((row) => row.id !== item.id);
    this.messageService.add({ severity: 'info', summary: 'Eliminado', detail: `Se eliminó ${item.name}.` });
  }

  severity(status: ProductItem['status']): 'success' | 'danger' {
    return status === 'Activo' ? 'success' : 'danger';
  }

  private createEmpty(): ProductItem {
    return {
      id: 0,
      code: '',
      name: '',
      price: 0,
      status: 'Activo'
    };
  }
}
