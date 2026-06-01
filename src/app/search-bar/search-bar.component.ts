import { Component, output } from '@angular/core';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-search-bar',
  standalone: true,
  imports: [FormsModule],
  templateUrl: './search-bar.component.html',
  styleUrl: './search-bar.component.scss'
})
export class SearchBarComponent {
  artistName = '';
  searchArtist = output<string>();

  onEnter(): void {
    this.searchArtist.emit(this.artistName);
  }
}
