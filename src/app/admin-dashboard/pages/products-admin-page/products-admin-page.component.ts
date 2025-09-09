import { ProductsService } from '@/products/services/products.service';
import { Component } from '@angular/core';
import { ActivatedRoute, ParamMap, Router } from '@angular/router';

@Component({
  selector: 'app-products-admin-page',
  templateUrl: './products-admin-page.component.html',
  styleUrls: ['./products-admin-page.component.css']
})
export class ProductsAdminPageComponent {
  products: any[] = [];
  pages: number = 0;
  currentPage: number = 1;
  productsPerPage: number = 10;
  totalProducts: number = 0;

  constructor(
    private activatedRoute: ActivatedRoute,
    private productsService: ProductsService,
    private router: Router,
  ) { }

  ngOnInit(): void {
    this.activatedRoute.queryParamMap.subscribe((params: ParamMap) => {
      const pageParam = params.get('page');
      const parsedPage = pageParam ? +pageParam : 1;
      this.currentPage = isNaN(parsedPage) ? 1 : parsedPage;

      this.loadProducts(this.currentPage);
    });
  }

  onProductsPerPageChange(event: Event) {
    const select = event.target as HTMLSelectElement;
    this.productsPerPage = Number(select.value);
    this.currentPage = 1;
    this.loadProducts(1);
    this.router.navigateByUrl(`/admin/products?page=1`);
  }

  loadProducts(page: number){
    // const offset = (this.currentPage - 1) * 9;
    const offset = (this.currentPage - 1) * this.productsPerPage;
    this.productsService.getProducts({
      // limit: 1
      offset,
      limit: this.productsPerPage
    })
    .subscribe({
      next: (resp) => {
        this.products = resp.products;
        this.pages = resp.pages;
        this.totalProducts = resp.count;
      },
      error: (err) => {
        console.error('Error al obtener productos:', err);
      }
    });
  }
}
