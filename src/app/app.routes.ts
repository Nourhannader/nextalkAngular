import { Routes } from '@angular/router';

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
    {path:'**',redirectTo: 'chat'}
];
