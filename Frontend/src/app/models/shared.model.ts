export interface Property {
  id: number;
  name: string;
  address: string;
  ownerName: string;
}

export interface Tenant {
  id: number;
  firstName: string;
  lastName: string;
  email: string;
  phone: string;
  fullName: string; // The computed property we added in C#!
}