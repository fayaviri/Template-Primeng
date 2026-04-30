import { Routes } from '@angular/router';

import { ShellComponent } from './core/layout/shell/shell';
import { DashboardPageComponent } from './features/dashboard/dashboard';
import { UsuariosPageComponent } from './features/usuarios/usuarios';
import { ReportesPageComponent } from './features/reportes/reportes';
import { ConfiguracionPageComponent } from './features/configuracion/configuracion';
import { FormLayoutDemoComponent } from './features/ui/form-layout-demo/form-layout-demo';
import { InputDemoComponent } from './features/ui/input-demo/input-demo';
import { ButtonDemoComponent } from './features/ui/button-demo/button-demo';
import { TableDemoComponent } from './features/ui/table-demo/table-demo';
import { OverlayDemoComponent } from './features/ui/overlay-demo/overlay-demo';
import { MessageDemoComponent } from './features/ui/message-demo/message-demo';
import { CrudDemoComponent } from './features/ui/crud-demo/crud-demo';

export const routes: Routes = [
  {
    path: '',
    component: ShellComponent,
    children: [
      { path: '', pathMatch: 'full', redirectTo: 'dashboard' },
      { path: 'dashboard', component: DashboardPageComponent },
      { path: 'usuarios', component: UsuariosPageComponent },
      { path: 'reportes', component: ReportesPageComponent },
      { path: 'configuracion', component: ConfiguracionPageComponent },
      { path: 'ui', pathMatch: 'full', redirectTo: 'ui/form-layout' },
      { path: 'ui/form-layout', component: FormLayoutDemoComponent },
      { path: 'ui/input', component: InputDemoComponent },
      { path: 'ui/button', component: ButtonDemoComponent },
      { path: 'ui/table', component: TableDemoComponent },
      { path: 'ui/overlay', component: OverlayDemoComponent },
      { path: 'ui/message', component: MessageDemoComponent },
      { path: 'ui/crud', component: CrudDemoComponent }
    ]
  },
  {
    path: '**',
    redirectTo: 'dashboard'
  }
];
