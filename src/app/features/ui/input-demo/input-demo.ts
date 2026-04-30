import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { CheckboxModule } from 'primeng/checkbox';
import { InputNumberModule } from 'primeng/inputnumber';
import { InputTextModule } from 'primeng/inputtext';
import { TextareaModule } from 'primeng/textarea';
import { PasswordModule } from 'primeng/password';
import { RadioButtonModule } from 'primeng/radiobutton';
import { SelectModule } from 'primeng/select';

import { CardBoxComponent } from '../../../shared/components/card-box/card-box';
import { PageHeaderComponent } from '../../../shared/components/page-header/page-header';

@Component({
  selector: 'app-input-demo',
  standalone: true,
  imports: [
    CommonModule,
    FormsModule,
    CheckboxModule,
    InputNumberModule,
    InputTextModule,
    TextareaModule,
    PasswordModule,
    RadioButtonModule,
    SelectModule,
    PageHeaderComponent,
    CardBoxComponent
  ],
  templateUrl: './input-demo.html',
  styleUrl: './input-demo.scss'
})
export class InputDemoComponent {
  readonly cityOptions = [
    { label: 'Santa Cruz', value: 'scz' },
    { label: 'La Paz', value: 'lp' },
    { label: 'Cochabamba', value: 'cbba' }
  ];

  model = {
    text: 'Texto base',
    email: 'usuario@demo.com',
    password: 'secret123',
    amount: 1500,
    city: 'scz',
    comment: 'Puedes usar esta página para probar estilos de inputs antes de crear módulos reales.',
    checked: true,
    option: 'a'
  };
}
