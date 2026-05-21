import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { IonicModule } from '@ionic/angular';
import { RouterModule, Routes } from '@angular/router';
import { AgendaSemanalPage } from './agenda-semanal.page';

const routes: Routes = [
  { path: '', component: AgendaSemanalPage }
];

@NgModule({
  imports: [
    CommonModule,
    IonicModule,
    RouterModule.forChild(routes)
  ],
  declarations: [AgendaSemanalPage]
})
export class AgendaSemanalPageModule {}
