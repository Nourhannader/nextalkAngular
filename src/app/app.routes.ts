import { Routes } from '@angular/router';
import {AuthGuard} from './core/auth/guards/auth.guard';

export const routes: Routes = [
    {path:'',loadComponent:() => 
        import('./layout/main-layout/main-layout').then(m => m.MainLayout),
        children:[
            { path: '',redirectTo: 'chat',pathMatch: 'full' },

           {path: 'chat', loadComponent: () =>
            import('./features/conversations/pages/chat-page/chat-page')
            .then(m => m.ChatPage)}
        ]
    },
    {path:'auth',loadChildren:() => import('./features/authentication/authentication.routes').then(m => m.AUTHENTICATION_ROUTES)},
    // {path:'chat',canActivate:[AuthGuard],
    //     loadChildren: () => import('./features/chat/chat.routes').then(m => m.CHAT_ROUTES)},
    // {path: 'profile',canActivate: [AuthGuard],
    // loadComponent: () => import('./features/profile/pages/profile/profile.component').then(m => m.ProfileComponent)},
   
    {path:'**',redirectTo: 'chat'}
];
