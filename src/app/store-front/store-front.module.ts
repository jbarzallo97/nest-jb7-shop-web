import { NgModule } from '@angular/core';
import { StoreFrontRoutingModule } from './store-front-routing.module';
import { StoreFrontLayoutComponent } from './layouts/store-front-layout/store-front-layout.component';
import { HomePageComponent } from './pages/home-page/home-page.component';
import { GenderPageComponent } from './pages/gender-page/gender-page.component';
import { NotFoundPageComponent } from './pages/not-found-page/not-found-page.component';
import { ProductPageComponent } from './pages/product-page/product-page.component';
import { NavbarComponent } from './components/navbar/navbar.component';
import { ProductCardComponent } from '@/products/components/product-card/product-card.component';
import { CommonModule } from '@angular/common';
import { ProductImagePipe } from '@/products/pipes/product-image.pipe';
import { ProductCarouselComponent } from '@/products/components/product-carousel/product-carousel.component';
import { PaginationComponent } from '@/shared/components/pagination/pagination.component';
import { SharedModule } from '@/shared/shared.module';

@NgModule({
  declarations: [
    StoreFrontLayoutComponent,
    HomePageComponent,
    GenderPageComponent,
    NotFoundPageComponent,
    ProductPageComponent,
    NavbarComponent,
    ProductCardComponent,
    // ProductCarouselComponent,
    // PaginationComponent
    // ProductImagePipe,
  ],
  imports: [
    // BrowserModule,
    CommonModule,
    StoreFrontRoutingModule,
    SharedModule
  ],
  providers: [],
})
export class StoreFrontModule { }
