import { Component, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Atendimento } from '../atendimento';

@Component({
  selector: 'app-agenda-form',
  imports: [FormsModule],
  templateUrl: './agenda-form.html',
  styles: ``,
})
export class AgendaForm {
  registro = signal<Atendimento>(<Atendimento>{});
}
