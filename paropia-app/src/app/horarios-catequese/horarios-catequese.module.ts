import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { IonicModule } from '@ionic/angular';
import { RouterModule, Routes } from '@angular/router';
import { HorariosCatequesePage } from './horarios-catequese.page';

const routes: Routes = [
  { path: '', component: HorariosCatequesePage }
];

@NgModule({
  imports: [
    CommonModule,
    IonicModule,
    RouterModule.forChild(routes)
  ],
  declarations: [HorariosCatequesePage]
})
export class HorariosCatequesePageModule {}
