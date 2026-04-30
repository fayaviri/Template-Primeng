export interface PanelMenuItem {
  label: string;
  icon: string;
  route?: string;
  exact?: boolean;
  children?: PanelMenuItem[];
}

/**
 * Menú único del sistema.
 *
 * Regla:
 * - El sidebar usa este arreglo completo.
 * - El rail se genera automáticamente usando solo el primer nivel.
 * - No dupliques rutas en otros arreglos para evitar selección incorrecta.
 */
export const MENU_ITEMS: PanelMenuItem[] = [
  {
    label: 'Dashboard',
    icon: 'pi-home',
    route: '/dashboard',
    exact: true
  },
  {
    label: 'UI Components',
    icon: 'pi-box',
    children: [
      { label: 'Form Layout', icon: 'pi-th-large', route: '/ui/form-layout' },
      { label: 'Input', icon: 'pi-pencil', route: '/ui/input' },
      { label: 'Button', icon: 'pi-stop', route: '/ui/button' },
      { label: 'Table', icon: 'pi-table', route: '/ui/table' },
      { label: 'Overlay', icon: 'pi-window-maximize', route: '/ui/overlay' },
      { label: 'Message', icon: 'pi-comment', route: '/ui/message' },
      { label: 'Crud', icon: 'pi-database', route: '/ui/crud' }
    ]
  },
  {
    label: 'Management',
    icon: 'pi-briefcase',
    children: [
      { label: 'Usuarios', icon: 'pi-user', route: '/usuarios' },
      { label: 'Reportes', icon: 'pi-chart-line', route: '/reportes' },
      { label: 'Configuración', icon: 'pi-sliders-h', route: '/configuracion' }
    ]
  }
];

/**
 * Rail generado desde el primer nivel del menú principal.
 * Si mañana agregas un nuevo grupo en MENU_ITEMS, aparecerá automáticamente aquí.
 */
export const RAIL_MENU_ITEMS: PanelMenuItem[] = MENU_ITEMS.map((item) => ({
  label: item.label,
  icon: item.icon,
  route: item.route,
  exact: item.exact,
  children: item.children
}));
