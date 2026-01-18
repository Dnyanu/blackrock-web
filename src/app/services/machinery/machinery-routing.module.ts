import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { MachineryComponent } from './machinery.component';

const routes: Routes = [{ path: '', component: MachineryComponent }];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule]
})
export class MachineryRoutingModule { }
