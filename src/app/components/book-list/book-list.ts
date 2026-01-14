import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';
import { CommonModule } from '@angular/common';
import { SearchBar } from '../search-bar/search-bar';
import { HeadBar } from '../head-bar/head-bar';
import { BookService } from '../../services/book-service';

@Component({
  selector: 'app-book-list',
  standalone: true,
  imports: [CommonModule, HeadBar, SearchBar],
  templateUrl: './book-list.html',
  styleUrls: ['./book-list.css'],
})
export class BookList implements OnInit {
  allBooks: any[] = [];

  booksList: any[] = [];

  isLoading = true;

  constructor(private bookService: BookService, private router: Router) {}

  ngOnInit(): void {
    this.loadAll();
  }

  loadAll() {
    this.isLoading = true;

    this.bookService.getBooks().subscribe({
      next: (data) => {
        this.allBooks = data.works || [];
        this.booksList = [...this.allBooks];
        this.isLoading = false;
      },
      error: () => {
        this.allBooks = [];
        this.booksList = [];
        this.isLoading = false;
      },
    });
  }

  onSearch(payload: { title: string; yearText: string }) {
    const t = (payload.title || '').toLowerCase().trim();
    const yText = (payload.yearText || '').trim(); // ex: "2", "20", "2012"

    this.booksList = this.allBooks.filter((b: any) => {
      const title = (b.title || '').toLowerCase();

      const bookYear = b.first_publish_year != null ? String(Number(b.first_publish_year)) : '';

      const okTitle = !t || title.includes(t);

      const okYear = !yText || (bookYear && bookYear.startsWith(yText));

      return okTitle && okYear;
    });
  }

  openDetails(book: any) {
    const id = (book.key || '').split('/').pop();
    this.router.navigate(['/book', id]);
  }

  coverUrl(coverId: number) {
    return `https://covers.openlibrary.org/b/id/${coverId}-M.jpg`;
  }
}
