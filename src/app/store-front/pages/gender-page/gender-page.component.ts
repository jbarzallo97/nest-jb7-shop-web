import { ProductsService } from '@/products/services/products.service';
import { Component, OnDestroy, OnInit } from '@angular/core';
import { ActivatedRoute, ParamMap } from '@angular/router';
import { combineLatest, distinctUntilChanged, map, Subject, takeUntil } from 'rxjs';

@Component({
  selector: 'app-gender-page',
  templateUrl: './gender-page.component.html',
  styleUrls: ['./gender-page.component.css']
})
export class GenderPageComponent implements OnInit, OnDestroy {
  gender: string = '';
  products: any[] = [];
  pages: number = 0;
  currentPage: number = 1;

  private destroy$ = new Subject<void>();

  constructor(
    private productsService: ProductsService,
    private route: ActivatedRoute
  ) {}

  ngOnInit(): void {
    combineLatest([
      this.route.paramMap.pipe(
        map((params) => params.get('gender') || ''),
        distinctUntilChanged() // ← solo si cambia el género
      ),
      this.route.queryParamMap.pipe(
        map((params) => {
          const pageParam = params.get('page');
          const parsedPage = pageParam ? +pageParam : 1;
          return isNaN(parsedPage) ? 1 : parsedPage;
        }),
        distinctUntilChanged() // ← solo si cambia la página
      ),
    ])
    .pipe(takeUntil(this.destroy$))
    .subscribe(([gender, page]) => {
      this.gender = gender;
      this.currentPage = page;
      this.loadProducts(page, gender);
    });
  }

  loadProducts(page: number, gender: string): void {
    const offset = (page - 1) * 9;

    this.productsService.getProducts({
      gender: gender,
      offset: offset,
    }).subscribe({
      next: (resp) => {
        this.products = resp.products;
        this.pages = resp.pages;
      },
      error: (err) => {
        console.error('Error al obtener productos:', err);
      }
    });
  }

  ngOnDestroy(): void {
    this.destroy$.next();
    this.destroy$.complete();
  }
}
