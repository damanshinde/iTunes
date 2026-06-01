import { HttpClient } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { map } from 'rxjs/operators';
import { Album } from '../models/album.model';

interface AlbumSearchResponse {
  results: Album[];
}

@Injectable({
  providedIn: 'root'
})
export class AlbumService {
  private http = inject(HttpClient);

  getAlbumsByArtist(artistName: string): Observable<Album[]> {
    const encodedArtist = encodeURIComponent(artistName);
    const url = `https://itunes.apple.com/search?media=music&entity=album&attribute=artistTerm&limit=50&term=${encodedArtist}`;

    return this.http.get<AlbumSearchResponse>(url).pipe(
      map((response) => response.results)
    );
  }
}
