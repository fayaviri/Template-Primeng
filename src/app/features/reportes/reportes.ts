import { Component } from '@angular/core';

import { PageHeaderComponent } from '../../shared/components/page-header/page-header';
import { CardBoxComponent } from '../../shared/components/card-box/card-box';

@Component({
  selector: 'app-reportes-page',
  standalone: true,
  imports: [PageHeaderComponent, CardBoxComponent],
  templateUrl: './reportes.html',
  styleUrl: './reportes.scss'
})
export class ReportesPageComponent {}
