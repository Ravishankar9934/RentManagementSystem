import { Component, inject, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Store } from '@ngxs/store';
import { AgGridAngular } from 'ag-grid-angular';
import { ColDef, themeQuartz } from 'ag-grid-community';

import { RentState } from '../../state/rent.state';
import { FetchRents } from '../../state/rent.actions';
import { RentFilter } from '../../models/rent.model';
import { RentCreateComponent } from '../rent-create/rent-create.component';

@Component({
  selector: 'app-rent-list',
  standalone: true,
  imports: [CommonModule, FormsModule, AgGridAngular, RentCreateComponent], 
  templateUrl: './rent-list.component.html',
  styleUrls: ['./rent-list.component.scss']
})
export class RentListComponent implements OnInit {
  private store = inject(Store);

  // --- GRID STATE ---
  rents = this.store.selectSignal(RentState.getRentItems);
  isLoading = this.store.selectSignal(RentState.isLoading);

  // --- MODAL STATE ---
  isModalOpen = false;

  // --- FULL FILTER STATE ---
  filter: RentFilter = { 
    searchTerm: null, 
    isPaid: null, 
    fromDate: null, 
    toDate: null 
  };
  
  // --- AG-GRID CONFIG ---
  theme = themeQuartz;
  colDefs: ColDef[] = [
    { field: 'id', headerName: 'ID', width: 70 },
    { field: 'propertyName', headerName: 'Property', flex: 1, filter: true },
    { field: 'tenantName', headerName: 'Tenant', flex: 1, filter: true },
    { field: 'amountDue', headerName: 'Amount', valueFormatter: (p) => `₹${p.value}` },
    { field: 'dueDate', headerName: 'Due Date', valueFormatter: (p) => new Date(p.value).toLocaleDateString() },
    { field: 'status', headerName: 'Status', cellStyle: (p) => p.value === 'Paid' ? { color: 'green', fontWeight: 'bold' } : { color: 'red', fontWeight: 'bold' } }
  ];

  ngOnInit() {
    this.onSearch();
  }

  // --- ACTIONS ---
  onSearch() {
    this.store.dispatch(new FetchRents(this.filter));
  }

  openModal() { 
    this.isModalOpen = true; 
  }
  
  closeModal() { 
    this.isModalOpen = false; 
  }
}