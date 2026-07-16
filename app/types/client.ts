 export interface Client {
  id: number;
  name: string;
  email: string;
  phone: string;
  domain: string;
  hosting_package: string;
  project_price: number;
  received_amount: number;
  due_amount: number;
  status: string;
  delivery_date: string | null;
  notes: string;
  created_at: string;
}