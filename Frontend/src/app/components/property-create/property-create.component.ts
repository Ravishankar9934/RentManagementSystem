import { Component, inject, Output, EventEmitter } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ReactiveFormsModule, FormBuilder, Validators, FormGroup } from '@angular/forms';
import { Store } from '@ngxs/store'; // Only the Store is injected, NO HttpClient!
import { CreateProperty } from '../../state/shared.actions';

@Component({
  selector: 'app-property-create',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule],
  templateUrl: './property-create.component.html',
  styleUrls: ['./property-create.component.scss'] // Added SCSS link
})
export class PropertyCreateComponent {
  private fb = inject(FormBuilder);
  private store = inject(Store);

  @Output() onCancel = new EventEmitter<void>();
  @Output() onSaved = new EventEmitter<void>();

  propForm: FormGroup = this.fb.group({
    name: ['', Validators.required],
    address: ['', Validators.required],
    ownerName: ['', Validators.required]
  });

  onSubmit() {
    if (this.propForm.valid) {
      // 1. Dispatch the payload to NGXS
      this.store.dispatch(new CreateProperty(this.propForm.value)).subscribe({
        next: () => {
          // 2. NGXS finished the POST and the GET. Tell the modal to close!
          this.onSaved.emit();
        },
        error: (err) => {
          alert('Error creating property. Check console.');
          console.error(err);
        }
      });
    }
  }
}