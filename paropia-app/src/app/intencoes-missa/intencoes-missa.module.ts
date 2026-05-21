import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { IonicModule } from '@ionic/angular';
import { RouterModule, Routes } from '@angular/router';
import { IntencoesMissaPage } from './intencoes-missa.page';

const routes: Routes = [
  { path: '', component: IntencoesMissaPage }
];

@NgModule({
  imports: [
    CommonModule,
    IonicModule,
    RouterModule.forChild(routes)
  ],
  declarations: [IntencoesMissaPage]
})
export class IntencoesMissaPageModule {}
