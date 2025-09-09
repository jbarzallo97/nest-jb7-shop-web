import { ProductsService } from '@/products/services/products.service';
import { Component, OnInit } from '@angular/core';
import { ActivatedRoute, ParamMap } from '@angular/router';

@Component({
  selector: 'app-home-page',
  templateUrl: './home-page.component.html',
  styleUrls: ['./home-page.component.css']
})
export class HomePageComponent implements OnInit {

  products: any[] = [];
  pages: number = 0;
  currentPage: number = 1;

  constructor(
    private activatedRoute: ActivatedRoute,
    private productsService: ProductsService,
  ) { }

  ngOnInit(): void {
    this.activatedRoute.queryParamMap.subscribe((params: ParamMap) => {
      const pageParam = params.get('page');
      const parsedPage = pageParam ? +pageParam : 1;
      this.currentPage = isNaN(parsedPage) ? 1 : parsedPage;

      this.loadProducts(this.currentPage);
    });
  }

  loadProducts(page: number){
    const offset = (this.currentPage - 1) * 9;
    this.productsService.getProducts({
      offset
      // limit: 1
    })
    .subscribe({
      next: (resp) => {
        this.products = resp.products;
        this.pages = resp.pages;
      },
      error: (err) => {
        console.error('Error al obtener productos:', err);
      }
    });
  }

}
