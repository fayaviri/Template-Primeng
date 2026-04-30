import { CommonModule } from '@angular/common';
import { Component, HostListener, OnInit, inject } from '@angular/core';
import { RouterOutlet } from '@angular/router';

import { ThemeConfiguratorComponent } from '../theme-configurator/theme-configurator';
import { ThemeService } from '../../theme/theme.service';
import { TopbarComponent } from '../topbar/topbar';
import { SidebarComponent } from '../sidebar/sidebar';
import { PanelMenuItem } from '../layout-menu';

@Component({
  selector: 'app-shell',
  standalone: true,
  imports: [
    CommonModule,
    RouterOutlet,
    TopbarComponent,
    SidebarComponent,
    ThemeConfiguratorComponent
  ],
  templateUrl: './shell.html',
  styleUrl: './shell.scss'
})
export class ShellComponent implements OnInit {
  private readonly themeService = inject(ThemeService);

  mobileSidebarVisible = false;
  themePanelVisible = false;
  isMobile = false;

  // Por defecto solo se muestra el rail.
  // Al hacer clic en un icono, se abre el menú completo sin cortar el contenido.
  sidebarMode: 'rail' | 'menu' = 'rail';

  ngOnInit(): void {
    void this.themeService;
    this.checkViewport();
  }

  @HostListener('window:resize')
  onResize(): void {
    this.checkViewport();
  }

  onMenuClick(): void {
    if (this.isMobile) {
      this.mobileSidebarVisible = true;
      return;
    }

    this.sidebarMode = this.sidebarMode === 'rail' ? 'menu' : 'rail';
  }

  openSidebarFromRail(item: PanelMenuItem): void {
    void item;
    this.sidebarMode = 'menu';
  }

  toggleThemePanel(): void {
    this.themePanelVisible = !this.themePanelVisible;
  }

  closeThemePanel(): void {
    this.themePanelVisible = false;
  }

  onMobileDrawerVisibleChange(visible: boolean): void {
    this.mobileSidebarVisible = visible;
  }

  closeMobileSidebar(): void {
    this.mobileSidebarVisible = false;
  }

  private checkViewport(): void {
    this.isMobile = window.innerWidth <= 992;

    if (this.isMobile) {
      this.themePanelVisible = false;
      this.sidebarMode = 'menu';
    } else {
      this.mobileSidebarVisible = false;
    }
  }
}
