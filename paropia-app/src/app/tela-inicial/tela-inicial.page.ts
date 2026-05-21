import { Component } from '@angular/core';
import { Router } from '@angular/router';

@Component({
  selector: 'app-tela-inicial',
  templateUrl: './tela-inicial.page.html',
  styleUrls: ['./tela-inicial.page.scss'],
  standalone: false,
})
export class TelaInicialPage {

  constructor(private router: Router) {}

  irParaMenu() {
    this.router.navigate(['/menu']);
  }
}
