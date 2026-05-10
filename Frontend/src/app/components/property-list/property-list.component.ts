import { Component, inject, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Store } from '@ngxs/store';
import { AgGridAngular } from 'ag-grid-angular';
import { ColDef, themeQuartz } from 'ag-grid-community';

import { PropertyState } from '../../state/property.state';
import { FetchProperties } from '../../state/shared.actions';
import { PropertyCreateComponent } from '../property-create/property-create.component';

@Component({
  selector: 'app-property-list',
  standalone: true,
  imports: [CommonModule, AgGridAngular, PropertyCreateComponent],
  templateUrl: './property-list.component.html',
  styleUrls: ['./property-list.component.scss']
})
export class PropertyListComponent implements OnInit {
  private store = inject(Store);
  
  // Global Data from NGXS
  properties = this.store.selectSignal(PropertyState.getProperties);
  
  // Traditional boolean for UI state
  isModalOpen = false; 

  theme = themeQuartz;
  colDefs: ColDef[] = [
    { field: 'id', headerName: 'ID', width: 70 },
    { field: 'name', headerName: 'Property Name', flex: 1, filter: true },
    { field: 'address', headerName: 'Address', flex: 2 },
    { field: 'ownerName', headerName: 'Owner', flex: 1, filter: true }
  ];

  ngOnInit() {
    this.store.dispatch(new FetchProperties());
  }

  openModal() {
    this.isModalOpen = true;
  }

  closeModal() {
    this.isModalOpen = false;
  }
}