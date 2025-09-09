import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';
import { ProductImagePipe } from '@/products/pipes/product-image.pipe';
import { PaginationComponent } from './components/pagination/pagination.component';
import { ProductCarouselComponent } from './components/product-carousel/product-carousel.component';
import { FormErrorLabelComponent } from './components/form-error-label/form-error-label.component';

@NgModule({
  declarations: [
    ProductImagePipe,
    PaginationComponent,
    ProductCarouselComponent,
    FormErrorLabelComponent
  ],
  imports: [
    CommonModule,
    RouterModule
  ],
  exports: [
    ProductImagePipe,
    PaginationComponent,
    ProductCarouselComponent,
    FormErrorLabelComponent
  ]
})
export class SharedModule { }

