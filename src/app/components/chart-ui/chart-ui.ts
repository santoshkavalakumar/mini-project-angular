import { Component, signal } from '@angular/core';

@Component({
  selector: 'app-chart-ui',
  imports: [],
  templateUrl: './chart-ui.html',
  styles: ``,
})
export class ChartUi {

  messages = signal<string[]>([]);

  send(msg:string){
    if(!msg.trim()) return;
    this.messages.update(list => [...list, msg]);
  }
}
