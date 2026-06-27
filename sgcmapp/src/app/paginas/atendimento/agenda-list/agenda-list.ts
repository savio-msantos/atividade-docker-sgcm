import { DatePipe, SlicePipe } from '@angular/common';
import { Component, OnInit, signal } from '@angular/core';
import { Atendimento } from '../atendimento';

@Component({
  selector: 'app-agenda-list',
  imports: [DatePipe, SlicePipe],
  templateUrl: './agenda-list.html',
  styles: ``,
})
export class AgendaList implements OnInit {
  registros = signal<Atendimento[]>([]);

  ngOnInit(): void {
    this.consultar();
  }

  consultar(): void {
    fetch('./json/agendamentos.json')
      .then(resposta => resposta.json())
      .then(dados => this.registros.set(dados));
  }
  
  remover(id: number): void {
    console.log('Remover', id);
  }
}
