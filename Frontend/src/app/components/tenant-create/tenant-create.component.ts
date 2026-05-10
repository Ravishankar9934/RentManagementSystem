import { Component, inject, Output, EventEmitter } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ReactiveFormsModule, FormBuilder, Validators, FormGroup } from '@angular/forms';
import { Store } from '@ngxs/store'; // STRICT SEPARATION: Only the Store is injected
import { CreateTenant } from '../../state/shared.actions';

@Component({
  selector: 'app-tenant-create',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule],
  templateUrl: './tenant-create.component.html',
  styleUrls: ['./tenant-create.component.scss']
})
export class TenantCreateComponent {
  private fb = inject(FormBuilder);
  private store = inject(Store);

  // Traditional Outputs for Modal control
  @Output() onCancel = new EventEmitter<void>();
  @Output() onSaved = new EventEmitter<void>();

  tenantForm: FormGroup = this.fb.group({
    firstName: ['', Validators.required],
    lastName: ['', Validators.required],
    email: ['', [Validators.required, Validators.email]], // Added email validation!
    phone: ['', Validators.required]
  });

  onSubmit() {
    if (this.tenantForm.valid) {
      this.store.dispatch(new CreateTenant(this.tenantForm.value)).subscribe({
        next: () => this.onSaved.emit(), // Close modal on success
        error: (err) => {
          alert('Error creating tenant. Check console.');
          console.error(err);
        }
      });
    }
  }
}