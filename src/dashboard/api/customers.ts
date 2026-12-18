import { request } from "./client";
import type {
  Customer,
  CustomerInput,
  CustomerUpdateInput,
} from "@/dashboard/types";

/** Customer list stays small (one per client/site contact), same reasoning as users.ts — fetch everything in one page rather than building paging UI. */
const MAX_PAGE_SIZE = 200;

interface CustomerOutDto {
  id: string;
  name: string;
  company_name: string | null;
  email: string;
  phone_number: string | null;
  created_at: string;
}

function mapCustomer(dto: CustomerOutDto): Customer {
  return {
    id: dto.id,
    name: dto.name,
    companyName: dto.company_name,
    email: dto.email,
    phoneNumber: dto.phone_number,
    createdAt: dto.created_at,
  };
}

export async function listCustomers(): Promise<Customer[]> {
  const dtos = await request<CustomerOutDto[]>("/api/v1/customers", {
    query: { page: 1, page_size: MAX_PAGE_SIZE },
  });
  return dtos.map(mapCustomer);
}

export async function createCustomer(
  input: CustomerInput,
): Promise<Customer> {
  const dto = await request<CustomerOutDto>("/api/v1/customers", {
    method: "POST",
    body: {
      name: input.name,
      company_name: input.companyName || null,
      email: input.email,
      phone_number: input.phoneNumber || null,
    },
  });
  return mapCustomer(dto);
}

export async function updateCustomer(
  customerId: string,
  input: CustomerUpdateInput,
): Promise<Customer> {
  const dto = await request<CustomerOutDto>(`/api/v1/customers/${customerId}`, {
    method: "PATCH",
    body: {
      name: input.name,
      company_name: input.companyName,
      email: input.email,
      phone_number: input.phoneNumber,
    },
  });
  return mapCustomer(dto);
}

export async function deleteCustomer(customerId: string): Promise<void> {
  await request<void>(`/api/v1/customers/${customerId}`, {
    method: "DELETE",
  });
}
