import { Component, inject, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Store } from '@ngxs/store';
import { AgGridAngular } from 'ag-grid-angular';
import { ColDef, themeQuartz } from 'ag-grid-community';

import { TenantState } from '../../state/tenant.state';
import { FetchTenants } from '../../state/shared.actions';
import { TenantCreateComponent } from '../tenant-create/tenant-create.component';

@Component({
  selector: 'app-tenant-list',
  standalone: true,
  imports: [CommonModule, AgGridAngular, TenantCreateComponent],
  templateUrl: './tenant-list.component.html',
  styleUrls: ['./tenant-list.component.scss']
})
export class TenantListComponent implements OnInit {
  private store = inject(Store);
  
  tenants = this.store.selectSignal(TenantState.getTenants);
  isModalOpen = false; // Traditional boolean state

  theme = themeQuartz;
  colDefs: ColDef[] = [
    { field: 'id', headerName: 'ID', width: 70 },
    { field: 'firstName', headerName: 'First Name', flex: 1, filter: true },
    { field: 'lastName', headerName: 'Last Name', flex: 1, filter: true },
    { field: 'email', headerName: 'Email', flex: 2 },
    { field: 'phone', headerName: 'Phone', flex: 1 }
  ];

  ngOnInit() {
    this.store.dispatch(new FetchTenants());
  }

  openModal() { this.isModalOpen = true; }
  closeModal() { this.isModalOpen = false; }
}