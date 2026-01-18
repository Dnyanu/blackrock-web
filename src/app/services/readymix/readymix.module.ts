import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';

import { ReadymixRoutingModule } from './readymix-routing.module';
import { ReadymixComponent } from './readymix.component';


@NgModule({
  declarations: [
    ReadymixComponent
  ],
  imports: [
    CommonModule,
    ReadymixRoutingModule
  ]
})
export class ReadymixModule { }
