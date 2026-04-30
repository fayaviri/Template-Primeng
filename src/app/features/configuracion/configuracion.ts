import { Component } from '@angular/core';

import { PageHeaderComponent } from '../../shared/components/page-header/page-header';
import { CardBoxComponent } from '../../shared/components/card-box/card-box';

@Component({
  selector: 'app-configuracion-page',
  standalone: true,
  imports: [PageHeaderComponent, CardBoxComponent],
  templateUrl: './configuracion.html',
  styleUrl: './configuracion.scss'
})
export class ConfiguracionPageComponent {}
