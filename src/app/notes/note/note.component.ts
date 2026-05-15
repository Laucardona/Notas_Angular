import { Component } from '@angular/core';

@Component({
  selector: 'app-note',
  templateUrl: './note.component.html',
  styleUrls: ['./note.component.scss']
})
export class NoteComponent {

  title: string = '';
  content: string = '';

  notes: any[] = [];

  agregarNota() {
    const nuevaNota = {
      title: this.title,
      content: this.content
    };

    this.notes.push(nuevaNota);

    this.title = '';
    this.content = '';
  }

  eliminarNota(index: number) {
    this.notes.splice(index, 1);
  }

}