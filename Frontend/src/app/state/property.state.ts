import { Injectable, inject } from '@angular/core';
import { State, Action, StateContext, Selector } from '@ngxs/store';
import { tap, switchMap } from 'rxjs/operators';
import { PropertyService } from '../services/property.service';
import { FetchProperties, CreateProperty } from './shared.actions';
import { Property } from '../models/shared.model';

@State<Property[]>({
  name: 'properties',
  defaults: []
})
@Injectable()
export class PropertyState {
  private api = inject(PropertyService);

  @Selector()
  static getProperties(state: Property[]): Property[] { return state; }

  @Action(FetchProperties)
  fetch(ctx: StateContext<Property[]>) {
    return this.api.getProperties().pipe(tap(data => ctx.setState(data)));
  }

  // ADDED: The State handles the creation and refreshes the list automatically!
  @Action(CreateProperty)
  createProperty(ctx: StateContext<Property[]>, action: CreateProperty) {
    return this.api.createProperty(action.payload).pipe(
      switchMap(() => {
        // Once creation succeeds, dispatch FetchProperties to update the grid silently
        return ctx.dispatch(new FetchProperties());
      })
    );
  }
}