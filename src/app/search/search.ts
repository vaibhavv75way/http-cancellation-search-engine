import { Component } from '@angular/core';
import { FormControl, ReactiveFormsModule } from '@angular/forms';
import {
  debounceTime,
  distinctUntilChanged,
  switchMap,
  startWith
} from 'rxjs/operators';
import { CommonModule } from '@angular/common';
import { SearchService } from './search.service';

@Component({
  selector: 'app-search',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule],
  templateUrl: './search.html'
})
export class SearchComponent {
  searchControl = new FormControl('');
  results$;
  loading$;
  error$;

  constructor(private searchService: SearchService) {
    this.results$ = this.searchControl.valueChanges.pipe(
      startWith(''),
      debounceTime(400),
      distinctUntilChanged(),
      switchMap(query =>
        this.searchService.search(query ?? '')
      )
    );

    this.loading$ = this.searchService.loading$;
    this.error$ = this.searchService.error$;
  }
}
