import { Component, inject } from '@angular/core';
import { PollStore } from '../../Stores/poll.store';
import {FormsModule} from '@angular/forms'

@Component({
  selector: 'app-vote',
  imports: [FormsModule],
  templateUrl: './vote.html',
  styles: ``,
})
export class Vote {

  newOption = "";

  store = inject(PollStore);

  addOption(){
    if(!this.newOption.trim()) return;
    this.store.addOption(this.newOption);
    this.newOption = "";
  }


  getPercentage(votes:number){
    const total = this.store.totalVotes();
    return total ? (votes/ total) * 100 :0 ;
  }
}
