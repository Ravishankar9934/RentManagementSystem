import { CreateRentPayload, RentFilter } from '../models/rent.model';

// Action: "Hey State, go get the rents using this filter!"
export class FetchRents {
  static readonly type = '[Rent API] Fetch Rents';
  constructor(public payload: RentFilter) {}
}
  
// Existing FetchRents class...
export class CreateRent {
  static readonly type = '[Rent API] Create Rent';
  constructor(public payload: CreateRentPayload) {}
}
