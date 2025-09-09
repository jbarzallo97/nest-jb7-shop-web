import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { NotAuthenticatedGuard } from './auth/guards/not-authenticated.guard';

const routes: Routes = [
  {
    path: 'auth',
    loadChildren: () => import('./auth/auth.module').then(m => m.AuthModule),
    canMatch: [NotAuthenticatedGuard]
  },
  {
    path: 'admin',
    loadChildren: () => import('./admin-dashboard/admin-dashboard.module').then(m => m.AdminDashboardModule)
  },
  {
    path: '',
    loadChildren: () => import('./store-front/store-front.module').then(m => m.StoreFrontModule)
  },

];

@NgModule({
  imports: [RouterModule.forRoot(routes, { useHash: true })], //# TODO: Check if this is needed
  exports: [RouterModule]
})
export class AppRoutingModule { }
