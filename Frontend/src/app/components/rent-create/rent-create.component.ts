import { Component, inject, OnInit, Output, EventEmitter } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ReactiveFormsModule, FormBuilder, Validators, FormGroup } from '@angular/forms';
import { Store } from '@ngxs/store';

import { CreateRent } from '../../state/rent.actions';
import { FetchProperties, FetchTenants } from '../../state/shared.actions';
import { PropertyState } from '../../state/property.state';
import { TenantState } from '../../state/tenant.state';

@Component({
  selector: 'app-rent-create',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule],
  templateUrl: './rent-create.component.html',
  styleUrls: ['./rent-create.component.scss']
})
export class RentCreateComponent implements OnInit {
  private fb = inject(FormBuilder);
  private store = inject(Store);

  // Traditional Modal Outputs
  @Output() onCancel = new EventEmitter<void>();
  @Output() onSaved = new EventEmitter<void>();

  // Live Dropdown Signals
  properties = this.store.selectSignal(PropertyState.getProperties);
  tenants = this.store.selectSignal(TenantState.getTenants);

  rentForm: FormGroup = this.fb.group({
    propertyId: [null, Validators.required],
    tenantId: [null, Validators.required],
    amountDue: [null, [Validators.required, Validators.min(1)]],
    dueDate: [null, Validators.required],
    isPaid: [false]
  });

  ngOnInit() {
    // Fetch live dropdown data when the modal opens
    this.store.dispatch([new FetchProperties(), new FetchTenants()]);
  }

  onSubmit() {
    if (this.rentForm.valid) {
      this.store.dispatch(new CreateRent(this.rentForm.value)).subscribe({
        next: () => this.onSaved.emit(), // Close the modal on success!
        error: (err) => {
          alert('Error creating rent record.');
          console.error(err);
        }
      });
    }
  }
}