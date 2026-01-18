import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { ReadymixComponent } from './readymix.component';

const routes: Routes = [{ path: '', component: ReadymixComponent }];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule]
})
export class ReadymixRoutingModule { }
