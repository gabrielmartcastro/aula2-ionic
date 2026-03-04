import { Component } from '@angular/core';

@Component({
  selector: 'app-home',
  templateUrl: 'home.page.html',
  styleUrls: ['home.page.scss'],
  standalone: false,
})
export class HomePage {

  constructor() {}

  linguagem="";
  linguagemEscolhida="";

  selecionarLinguagem(){
    this.linguagemEscolhida="vc escolheu " + this.linguagem;
  }


}
