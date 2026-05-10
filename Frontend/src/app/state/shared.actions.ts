export class FetchProperties {
  static readonly type = '[Shared API] Fetch Properties';
}

// ADDED: The Action command for creating
export class CreateProperty {
  static readonly type = '[Shared API] Create Property';
  constructor(public payload: any) {}
}

export class FetchTenants {
  static readonly type = '[Shared API] Fetch Tenants';
}

// ADDED: Action to create a tenant
export class CreateTenant {
  static readonly type = '[Shared API] Create Tenant';
  constructor(public payload: any) {}
}