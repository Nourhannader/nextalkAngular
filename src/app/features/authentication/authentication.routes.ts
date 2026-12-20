import { Routes } from '@angular/router';
import { GuestGuard } from '../../core/auth/guards/guest.guard';

export const AUTHENTICATION_ROUTES: Routes = [
    {
        path:'',canActivate:[GuestGuard],
        children:[
            {path:'login',loadComponent: () => import('./pages/login/login/login').then(m => m.LoginComponent)},
            {path:'register',loadComponent: () => import('./pages/register/register/register').then(m => m.RegisterComponent)},
            {path: '', redirectTo: 'login', pathMatch: 'full'}
        ]
    }
];