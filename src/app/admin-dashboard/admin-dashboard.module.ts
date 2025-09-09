import { CommonModule } from '@angular/common';
import { NgModule } from '@angular/core';
import { AdminDashboardRoutingModule } from './admin-dashboard-routing.module';
import { AdminDashboardLayoutComponent } from './layouts/admin-dashboard-layout/admin-dashboard-layout.component';
import { ProductAdminPageComponent } from './pages/product-admin-page/product-admin-page.component';
import { ProductsAdminPageComponent } from './pages/products-admin-page/products-admin-page.component';
import { ProductTableComponent } from '@/products/components/product-table/product-table.component';
import { ProductImagePipe } from '@/products/pipes/product-image.pipe';
import { SharedModule } from '@/shared/shared.module';
import { ProductDetailsComponent } from './pages/product-admin-page/product-details/product-details.component';
import { ReactiveFormsModule } from '@angular/forms';
import { RouterModule } from '@angular/router';


@NgModule({
  declarations: [
    AdminDashboardLayoutComponent,
    ProductAdminPageComponent,
    ProductsAdminPageComponent,
    ProductTableComponent,
    ProductDetailsComponent,
    // ProductImagePipe
  ],
  imports: [
    // BrowserModule,
    CommonModule,
    AdminDashboardRoutingModule,
    SharedModule,
    ReactiveFormsModule,
    RouterModule
  ],
  providers: [],
})
export class AdminDashboardModule { }
