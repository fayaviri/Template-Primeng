import { CommonModule } from '@angular/common';
import { Component, EventEmitter, Output, inject } from '@angular/core';
import { ButtonModule } from 'primeng/button';

import { ThemeService } from '../../theme/theme.service';

@Component({
  selector: 'app-theme-configurator',
  standalone: true,
  imports: [CommonModule, ButtonModule],
  templateUrl: './theme-configurator.html',
  styleUrl: './theme-configurator.scss'
})
export class ThemeConfiguratorComponent {
  @Output() close = new EventEmitter<void>();

  readonly themeService = inject(ThemeService);
}
