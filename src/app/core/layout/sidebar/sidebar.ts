import { CommonModule } from '@angular/common';
import { Component, EventEmitter, Input, Output, OnDestroy, OnInit, inject } from '@angular/core';
import { NavigationEnd, Router, RouterLink, RouterLinkActive } from '@angular/router';
import { Subject, filter, takeUntil } from 'rxjs';

import { MENU_ITEMS, RAIL_MENU_ITEMS, PanelMenuItem } from '../layout-menu';

@Component({
  selector: 'app-sidebar',
  standalone: true,
  imports: [CommonModule, RouterLink, RouterLinkActive],
  templateUrl: './sidebar.html',
  styleUrl: './sidebar.scss'
})
export class SidebarComponent implements OnInit, OnDestroy {
  private readonly router = inject(Router);
  private readonly destroy$ = new Subject<void>();

  @Input() mobile = false;
  @Input() mode: 'rail' | 'menu' = 'rail';

  @Output() navigate = new EventEmitter<void>();
  @Output() railSelect = new EventEmitter<PanelMenuItem>();

  readonly menuItems = MENU_ITEMS;
  readonly railItems = RAIL_MENU_ITEMS;
  readonly expandedGroups = new Set<string>(['UI Components']);

  ngOnInit(): void {
    this.expandGroupsForCurrentRoute();

    this.router.events
      .pipe(
        filter((event) => event instanceof NavigationEnd),
        takeUntil(this.destroy$)
      )
      .subscribe(() => this.expandGroupsForCurrentRoute());
  }

  ngOnDestroy(): void {
    this.destroy$.next();
    this.destroy$.complete();
  }

  onRailClick(item: PanelMenuItem): void {
    this.expandedGroups.clear();

    if (item.children?.length) {
      this.expandedGroups.add(item.label);
      this.railSelect.emit(item);
      return;
    }

    if (item.route) {
      this.router.navigate([item.route]);
      this.railSelect.emit(item);
    }
  }

  onNavigate(): void {
    if (this.mobile) {
      this.navigate.emit();
    }
  }

  isExpanded(label: string): boolean {
    return this.expandedGroups.has(label);
  }

  toggleGroup(label: string): void {
    if (this.expandedGroups.has(label)) {
      this.expandedGroups.delete(label);
    } else {
      this.expandedGroups.add(label);
    }
  }

  isItemActive(item: PanelMenuItem): boolean {
    if (item.route) {
      return this.router.isActive(item.route, item.exact ? {
        paths: 'exact',
        queryParams: 'ignored',
        matrixParams: 'ignored',
        fragment: 'ignored'
      } : {
        paths: 'subset',
        queryParams: 'ignored',
        matrixParams: 'ignored',
        fragment: 'ignored'
      });
    }

    return item.children?.some((child) => this.isItemActive(child)) ?? false;
  }

  trackByLabel(_: number, item: PanelMenuItem): string {
    return item.label;
  }

  private expandGroupsForCurrentRoute(): void {
    for (const group of this.menuItems) {
      if (group.children?.some((child) => this.isItemActive(child))) {
        this.expandedGroups.add(group.label);
      }
    }
  }
}
