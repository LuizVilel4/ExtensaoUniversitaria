import { NgModule } from '@angular/core';
import { PreloadAllModules, RouterModule, Routes } from '@angular/router';

const routes: Routes = [
  {
    path: '',
    redirectTo: 'tela-inicial',
    pathMatch: 'full'
  },
  {
    path: 'tela-inicial',
    loadChildren: () => import('./tela-inicial/tela-inicial.module').then(m => m.TelaInicialPageModule)
  },
  {
    path: 'menu',
    loadChildren: () => import('./menu/menu.module').then(m => m.MenuPageModule)
  },
  {
    path: 'agenda-semanal',
    loadChildren: () => import('./agenda-semanal/agenda-semanal.module').then(m => m.AgendaSemanalPageModule)
  },
  {
    path: 'intencoes-missa',
    loadChildren: () => import('./intencoes-missa/intencoes-missa.module').then(m => m.IntencoesMissaPageModule)
  },
  {
    path: 'horarios-missa',
    loadChildren: () => import('./horarios-missa/horarios-missa.module').then(m => m.HorariosMissaPageModule)
  },
  {
    path: 'horarios-catequese',
    loadChildren: () => import('./horarios-catequese/horarios-catequese.module').then(m => m.HorariosCatequesePageModule)
  },
];

@NgModule({
  imports: [
    RouterModule.forRoot(routes, { preloadingStrategy: PreloadAllModules })
  ],
  exports: [RouterModule]
})
export class AppRoutingModule { }
