import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { IonicModule } from '@ionic/angular';
import { RouterModule, Routes } from '@angular/router';
import { HorariosMissaPage } from './horarios-missa.page';

const routes: Routes = [
  { path: '', component: HorariosMissaPage }
];

@NgModule({
  imports: [
    CommonModule,
    IonicModule,
    RouterModule.forChild(routes)
  ],
  declarations: [HorariosMissaPage]
})
export class HorariosMissaPageModule {}
