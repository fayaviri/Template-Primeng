import { Component } from '@angular/core';

import { PageHeaderComponent } from '../../shared/components/page-header/page-header';
import { CardBoxComponent } from '../../shared/components/card-box/card-box';

@Component({
  selector: 'app-usuarios-page',
  standalone: true,
  imports: [PageHeaderComponent, CardBoxComponent],
  templateUrl: './usuarios.html',
  styleUrl: './usuarios.scss'
})
export class UsuariosPageComponent {}
