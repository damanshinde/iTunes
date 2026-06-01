import { TitleCasePipe } from '@angular/common';
import { Component, OnDestroy, computed, signal } from '@angular/core';
import { Subscription } from 'rxjs';
import { Album } from './models/album.model';
import { AlbumService } from './services/album.service';
import { SearchBarComponent } from './search-bar/search-bar.component';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [SearchBarComponent, TitleCasePipe],
  templateUrl: './app.html',
  styleUrl: './app.scss'
})
export class App implements OnDestroy {
  artistName = signal('');
  albums = signal<Album[]>([]);
  isLoading = signal(false);
  errorMessage = signal('');
  hasSearched = computed(() => this.artistName().trim().length > 0);

  private albumSubscription?: Subscription;

  constructor(private albumService: AlbumService) {}

  searchAlbums(artist: string): void {
    const trimmedArtist = artist.trim();

    this.artistName.set(trimmedArtist);
    this.albums.set([]);
    this.errorMessage.set('');

    this.albumSubscription?.unsubscribe();

    if (!trimmedArtist) {
      return;
    }

    this.isLoading.set(true);
    this.albumSubscription = this.albumService.getAlbumsByArtist(trimmedArtist).subscribe({
      next: (albums) => {
        this.albums.set(albums);
        this.isLoading.set(false);
      },
      error: () => {
        this.errorMessage.set('Something went wrong while loading albums.');
        this.isLoading.set(false);
      }
    });
  }

  ngOnDestroy(): void {
    this.albumSubscription?.unsubscribe();
  }
}
