import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { BehaviorSubject, Observable, of } from 'rxjs';
import { catchError, map, tap } from 'rxjs/operators';
import { Product } from '../models/product';

@Injectable({ providedIn: 'root' })
export class SearchService {
  private API_URL = 'https://dummyjson.com/products';

  loading$ = new BehaviorSubject<boolean>(false);
  error$ = new BehaviorSubject<string | null>(null);

  constructor(private http: HttpClient) {}

  search(query: string): Observable<Product[]> {
  if (!query.trim()) {
    return of([]);
  }

  this.loading$.next(true);
  this.error$.next(null);

  return this.http
    .get<{ products: Product[] }>(
      `${this.API_URL}/search?q=${encodeURIComponent(query)}`
    )
    .pipe(
      map(res => res.products),
      tap(() => this.loading$.next(false)),
      catchError(() => {
        this.loading$.next(false);
        this.error$.next('Something went wrong');
        return of([]);
      })
    );
  }
}