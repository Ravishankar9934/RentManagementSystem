import { Injectable, inject } from '@angular/core';
import { State, Action, StateContext, Selector } from '@ngxs/store';
import { tap, switchMap } from 'rxjs/operators';
import { TenantService } from '../services/tenant.service';
import { FetchTenants, CreateTenant } from './shared.actions';
import { Tenant } from '../models/shared.model';

@State<Tenant[]>({
  name: 'tenants',
  defaults: []
})
@Injectable()
export class TenantState {
  private api = inject(TenantService);

  @Selector()
  static getTenants(state: Tenant[]): Tenant[] { return state; }

  @Action(FetchTenants)
  fetch(ctx: StateContext<Tenant[]>) {
    return this.api.getTenants().pipe(tap(data => ctx.setState(data)));
  }

  // ADDED: Handle creation and auto-refresh the grid!
  @Action(CreateTenant)
  createTenant(ctx: StateContext<Tenant[]>, action: CreateTenant) {
    return this.api.createTenant(action.payload).pipe(
      switchMap(() => {
        return ctx.dispatch(new FetchTenants());
      })
    );
  }
}