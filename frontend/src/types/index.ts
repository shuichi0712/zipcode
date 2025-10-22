export interface Member {
  name: string;
  age: number;
  zipcode: string;
  address: string;
}

export interface AddressResponse {
  zipcode: string;
  address: string;
  prefecture: string;
  city: string;
  town: string;
}
