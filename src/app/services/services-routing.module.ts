import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { ServicesComponent } from './services.component';

const routes: Routes = [
  {
    path: '',
    component: ServicesComponent,
    children: [
      {
        path: 'materials',
        loadChildren: () =>
          import('./materials/materials.module').then((m) => m.MaterialsModule),
      },
      {
        path: 'readymix',
        loadChildren: () =>
          import('./readymix/readymix.module').then((m) => m.ReadymixModule),
      },
      {
        path: 'manpower',
        loadChildren: () =>
          import('./manpower/manpower.module').then((m) => m.ManpowerModule),
      },
      {
        path: 'machinery',
        loadChildren: () =>
          import('./machinery/machinery.module').then((m) => m.MachineryModule),
      },
      {
        path: '',
        redirectTo: 'materials',
        pathMatch: 'full',
      },
    ],
  },
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule],
})
export class ServicesRoutingModule {}
