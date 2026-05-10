import { Routes } from '@angular/router';
import { RentListComponent } from './components/rent-list/rent-list.component';

export const routes: Routes = [
    // 1. Default route (Dashboard/Home)
    { path: '', redirectTo: 'dashboard', pathMatch: 'full' },

    // 2. We will create a simple dashboard next
    {
        path: 'dashboard',
        loadComponent: () => import('./components/dashboard/dashboard.component').then(m => m.DashboardComponent)
    },

    // 3. Lazy loaded feature modules
    {
        path: 'rents',
        loadComponent: () => import('./components/rent-list/rent-list.component').then(m => m.RentListComponent)
    },

    {
        path: 'properties',
        loadComponent: () => import('./components/property-list/property-list.component').then(m => m.PropertyListComponent)
    },
    {
        path: 'tenants',
        loadComponent: () => import('./components/tenant-list/tenant-list.component').then(m => m.TenantListComponent)
    }
];