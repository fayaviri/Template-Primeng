import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import { TableModule } from 'primeng/table';
import { TagModule } from 'primeng/tag';

import { CardBoxComponent } from '../../../shared/components/card-box/card-box';
import { PageHeaderComponent } from '../../../shared/components/page-header/page-header';

@Component({
  selector: 'app-table-demo',
  standalone: true,
  imports: [CommonModule, TableModule, TagModule, PageHeaderComponent, CardBoxComponent],
  templateUrl: './table-demo.html',
  styleUrl: './table-demo.scss'
})
export class TableDemoComponent {
  readonly rows = [
    { code: 'USR-001', name: 'Ana Suárez', area: 'Tecnología', status: 'Activo' },
    { code: 'USR-002', name: 'Luis Rojas', area: 'Reportes', status: 'Inactivo' },
    { code: 'USR-003', name: 'Marta Ríos', area: 'Operaciones', status: 'Activo' },
    { code: 'USR-004', name: 'Jorge Peña', area: 'Soporte', status: 'Pendiente' }
  ];

  getSeverity(status: string): 'success' | 'danger' | 'warn' | 'info' {
    switch (status) {
      case 'Activo': return 'success';
      case 'Inactivo': return 'danger';
      case 'Pendiente': return 'warn';
      default: return 'info';
    }
  }
}
