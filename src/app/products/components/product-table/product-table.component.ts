import { Component, Input } from '@angular/core';
import { Product } from '@/products/interfaces/product.interface';

@Component({
  selector: 'product-table',
  templateUrl: './product-table.component.html',
  styleUrls: ['./product-table.component.css']
})
export class ProductTableComponent {
  @Input() products!: Product[];

  trackById(index: number, product: Product): string | number {
    return product.id;
  }
}
