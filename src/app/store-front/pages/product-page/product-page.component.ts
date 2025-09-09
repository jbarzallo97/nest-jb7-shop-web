import { Product } from '@/products/interfaces/product.interface';
import { ProductsService } from '@/products/services/products.service';
import { Component } from '@angular/core';
import { ActivatedRoute } from '@angular/router';

@Component({
  selector: 'app-product-page',
  templateUrl: './product-page.component.html',
  styleUrls: ['./product-page.component.css']
})
export class ProductPageComponent {

  productIdSlug: string = "";
  isLoading: boolean = true;
  product?: Product;

  constructor(
    private productsService: ProductsService,
    private activateRoute: ActivatedRoute,
  ) {
    this.activateRoute.paramMap.subscribe(params => {
      const slug = params.get('idSlug');
      if (slug) {
        this.productIdSlug = slug;

        // Ahora puedes llamar a tu servicio
        this.productsService.getProductByIdSlug(this.productIdSlug).subscribe(product => {
          // console.log('Producto:', product);
          this.isLoading = false;
          this.product = product;
        });
      }
    });
  }

}
