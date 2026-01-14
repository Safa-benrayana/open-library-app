import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable, map } from 'rxjs';

@Injectable({
  providedIn: 'root',
})
export class BookService {
  private httpClient = inject(HttpClient);

  private subjectUrl = 'https://openlibrary.org/subjects/computers.json';

  getBooks(): Observable<any> {
    return this.httpClient.get<any>(this.subjectUrl);
  }

  getBookById(id: string): Observable<any> {
    return this.httpClient.get<any>(`https://openlibrary.org/works/${id}.json`);
  }

  searchBooksByTitle(title: string): Observable<any> {
    return this.getBooks().pipe(
      map((data) => {
        const t = (title || '').toLowerCase().trim();
        if (!t) return data;
        return {
          ...data,
          works: (data.works || []).filter((b: any) => (b.title || '').toLowerCase().includes(t)),
        };
      })
    );
  }

  searchBooksByYear(year: number | null): Observable<any> {
    return this.getBooks().pipe(
      map((data) => {
        if (!year) return data;
        return {
          ...data,
          works: (data.works || []).filter((b: any) => b.first_publish_year === year),
        };
      })
    );
  }

  searchBooks(title: string, year: number | null): Observable<any> {
    return this.getBooks().pipe(
      map((data) => {
        const t = (title || '').toLowerCase().trim();
        return {
          ...data,
          works: (data.works || []).filter((b: any) => {
            const okTitle = !t || (b.title || '').toLowerCase().includes(t);
            const okYear = !year || b.first_publish_year === year;
            return okTitle && okYear;
          }),
        };
      })
    );
  }
}
