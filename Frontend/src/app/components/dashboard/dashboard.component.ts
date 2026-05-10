import { Component } from '@angular/core';
import { RouterModule } from '@angular/router';

@Component({
  selector: 'app-dashboard',
  standalone: true,
  imports: [RouterModule],
  template: `
    <div style="font-family: sans-serif;">
      <h1>Owner Dashboard</h1>
      <p>Welcome back! Select a module to manage your portfolio.</p>

      <div style="display: flex; gap: 20px; margin-top: 30px;">
        
        <!-- Dashboard Cards acting as huge buttons -->
        <div class="card" routerLink="/properties">
          <h3>🏠 Properties</h3>
          <p>Add new properties or view existing ones.</p>
          <button>Manage Properties</button>
        </div>

        <div class="card" routerLink="/tenants">
          <h3>👥 Tenants</h3>
          <p>Register new tenants and view contact info.</p>
          <button>Manage Tenants</button>
        </div>

        <div class="card" routerLink="/rents">
          <h3>💰 Rents & Billing</h3>
          <p>Collect payments and generate reports.</p>
          <button>Manage Rents</button>
        </div>

      </div>
    </div>
  `,
  styles: [`
    .card {
      background: white;
      padding: 20px;
      border-radius: 8px;
      box-shadow: 0 4px 8px rgba(0,0,0,0.1);
      flex: 1;
      cursor: pointer;
      transition: transform 0.2s;
    }
    .card:hover {
      transform: translateY(-5px);
      border: 1px solid #007bff;
    }
    button {
      background: #007bff; color: white; border: none; padding: 10px; border-radius: 4px; cursor: pointer; width: 100%;
    }
  `]
})
export class DashboardComponent {}