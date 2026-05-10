import { ComponentFixture, TestBed } from '@angular/core/testing';

import { RentCreateComponent } from './rent-create.component';

describe('RentCreateComponent', () => {
  let component: RentCreateComponent;
  let fixture: ComponentFixture<RentCreateComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [RentCreateComponent],
    }).compileComponents();

    fixture = TestBed.createComponent(RentCreateComponent);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
