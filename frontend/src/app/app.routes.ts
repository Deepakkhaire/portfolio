import { Routes } from '@angular/router';
import { authGuard } from './core/guards/auth-guard';

export const routes: Routes = [
    {
        path: '',
        pathMatch: 'full',
        loadComponent: () =>
            import('./features/home/home')
                .then(m => m.Home)
    },

    {
        path: 'about',
        loadComponent: () =>
            import('./features/about/about')
                .then(m => m.About)
    },
    {
        path: 'admin/login',
        loadComponent: () =>
            import('./features/admin/login/login')
                .then(m => m.Login)
    },
    {
        path: 'admin/dashboard',
        canActivate: [authGuard],
        loadComponent: () =>
            import('./features/admin/dashboard/dashboard')
                .then(m => m.Dashboard)
    },
    {
        path: 'admin/messages',
        canActivate: [authGuard],
        loadComponent: () =>
            import('./features/admin/messages/messages')
                .then(m => m.Messages)
    },
    {
        path: 'admin/projects',
        canActivate: [authGuard],
        loadComponent: () =>
            import('./features/admin/manage-projects/manage-projects')
                .then(m => m.ManageProjects)
    },
    {
        path: '**',
        redirectTo: ''
    }
];