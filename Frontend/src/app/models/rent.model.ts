// This matches your C# RentDto exactly
export interface Rent {
  id: number;
  propertyName: string;
  tenantName: string;
  amountDue: number;
  dueDate: string; // Dates come as ISO strings from .NET
  isPaid: boolean;
  status: string;
}

// This matches your C# RentFilterDto exactly
export interface RentFilter {
  searchTerm?: string | null;
  isPaid?: boolean | null;
  fromDate?: string | null;
  toDate?: string | null;
}

export interface CreateRentPayload {
  propertyId: number;
  tenantId: number;
  amountDue: number;
  dueDate: string;
  isPaid: boolean;
}