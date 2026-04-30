import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import { ButtonModule } from 'primeng/button';
import { DialogModule } from 'primeng/dialog';
import { DrawerModule } from 'primeng/drawer';

import { CardBoxComponent } from '../../../shared/components/card-box/card-box';
import { PageHeaderComponent } from '../../../shared/components/page-header/page-header';

@Component({
  selector: 'app-overlay-demo',
  standalone: true,
  imports: [CommonModule, ButtonModule, DialogModule, DrawerModule, PageHeaderComponent, CardBoxComponent],
  templateUrl: './overlay-demo.html',
  styleUrl: './overlay-demo.scss'
})
export class OverlayDemoComponent {
  dialogVisible = false;
  drawerVisible = false;
}
