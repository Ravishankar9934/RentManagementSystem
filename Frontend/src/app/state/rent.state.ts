import { Injectable, inject } from '@angular/core';
import { State, Action, StateContext, Selector } from '@ngxs/store';
import { switchMap, tap } from 'rxjs/operators';
import { RentService } from '../services/rent.service';
import { CreateRent, FetchRents } from './rent.actions';
import { Rent } from '../models/rent.model';

// 1. Define the shape of our State (What are we storing?)
export interface RentStateModel {
  items: Rent[];
  isLoading: boolean;
}

// 2. Decorate the class to register it with NGXS
@State<RentStateModel>({
  name: 'rents',
  defaults: {
    items: [],
    isLoading: false
  }
})
@Injectable()
export class RentState {
  private rentService = inject(RentService);

  // 3. SELECTORS: How the UI reads data from the state
  @Selector()
  static getRentItems(state: RentStateModel): Rent[] {
    return state.items;
  }

  @Selector()
  static isLoading(state: RentStateModel): boolean {
    return state.isLoading;
  }

  // 4. ACTIONS (Side Effects): How the state handles commands
  @Action(FetchRents)
  fetchRents(ctx: StateContext<RentStateModel>, action: FetchRents) {
    // Tell the UI we are loading
    ctx.patchState({ isLoading: true });

    // Call the .NET API
    return this.rentService.getRents(action.payload).pipe(
      tap((data: Rent[]) => {
        // When data comes back, save it to the state and turn off loading
        ctx.patchState({
          items: data,
          isLoading: false
        });
      })
    );
  }
  @Action(CreateRent)
  createRent(ctx: StateContext<RentStateModel>, action: CreateRent) {
    // 1. Call the API to create the record
    return this.rentService.createRent(action.payload).pipe(
      // 2. switchMap waits for the POST to finish, then triggers a new action
      switchMap(() => {
        alert('Rent successfully created!');

        // 3. Dispatch FetchRents with empty filters to reload the AG-Grid data!
        return ctx.dispatch(new FetchRents({ searchTerm: null, isPaid: null, fromDate: null, toDate: null }));
      })
    );
  }
}