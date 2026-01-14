import { Component, EventEmitter, Output } from '@angular/core';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-search-bar',
  imports: [FormsModule],
  templateUrl: './search-bar.html',
  styleUrl: './search-bar.css',
})
export class SearchBar {
  title: string = '';
  yearText: string = '';

  @Output() searchEvent = new EventEmitter<{ title: string; yearText: string }>();

  onLiveSearch() {
    this.searchEvent.emit({
      title: this.title,
      yearText: this.yearText,
    });
  }

  onReset() {
    this.title = '';
    this.yearText = '';
    this.searchEvent.emit({ title: '', yearText: '' });
  }
}
