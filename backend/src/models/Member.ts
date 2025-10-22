export interface Member {
  id?: number;
  name: string;
  age: number;
  zipcode: string;
  address: string;
  created_at?: string;
}

export interface CreateMemberDto {
  name: string;
  age: number;
  zipcode: string;
  address: string;
}
