import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { ButtonModule } from 'primeng/button';
import { CheckboxModule } from 'primeng/checkbox';
import { InputTextModule } from 'primeng/inputtext';
import { TextareaModule } from 'primeng/textarea';
import { RadioButtonModule } from 'primeng/radiobutton';
import { SelectModule } from 'primeng/select';

import { CardBoxComponent } from '../../../shared/components/card-box/card-box';
import { PageHeaderComponent } from '../../../shared/components/page-header/page-header';

@Component({
  selector: 'app-form-layout-demo',
  standalone: true,
  imports: [
    CommonModule,
    FormsModule,
    ButtonModule,
    CheckboxModule,
    InputTextModule,
    TextareaModule,
    RadioButtonModule,
    SelectModule,
    PageHeaderComponent,
    CardBoxComponent
  ],
  templateUrl: './form-layout-demo.html',
  styleUrl: './form-layout-demo.scss'
})
export class FormLayoutDemoComponent {
  readonly departments = [
    { label: 'Tecnología', value: 'tech' },
    { label: 'Administración', value: 'admin' },
    { label: 'Operaciones', value: 'ops' }
  ];

  form = {
    firstName: 'Ana',
    lastName: 'Suárez',
    email: 'ana.suarez@institucion.bo',
    phone: '70000000',
    department: 'tech',
    role: 'leader',
    notes: 'Formulario de ejemplo para maquetar vistas más complejas.',
    active: true,
    newsletter: true
  };
}
