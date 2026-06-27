import { DatePipe } from '@angular/common';
import { Component } from '@angular/core';

@Component({
  selector: 'app-agenda-list',
  imports: [DatePipe],
  templateUrl: './agenda-list.html',
  styles: ``,
})
export class AgendaList {
  remover(id: number): void {
    console.log('Remover', id);
  }
}
