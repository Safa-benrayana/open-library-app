import { Component, OnInit } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { BookService } from '../../services/book-service';
import { HeadBar } from '../head-bar/head-bar';

@Component({
  selector: 'app-book-details',
  imports: [HeadBar],
  templateUrl: './book-details.html',
  styleUrl: './book-details.css',
})
export class BookDetails implements OnInit {
  bookId!: string;
  book: any;

  constructor(private route: ActivatedRoute, private bookService: BookService) {}

  ngOnInit(): void {
    this.bookId = this.route.snapshot.paramMap.get('id')!;
    this.bookService.getBookById(this.bookId).subscribe((data) => {
      this.book = data;
    });
  }
}
