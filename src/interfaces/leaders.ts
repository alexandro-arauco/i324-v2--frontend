import { Column, Pagination } from "./common";
import { Ministry } from "./ministries";

export interface ListLeaders {
  data: Leader[];
  pagination: Pagination;
}

export interface Leader {
  id: number;
  name: string;
  phoneNumber: string;
  email: string;
  gender: string;
  ministriesToLeaders: Ministry[];
}

export const ColumnListLeaders: Column<Leader>[] = [
  {
    key: "name",
    header: "Nombre",
  },
  {
    key: "phoneNumber",
    header: "Teléfono",
  },
  {
    key: "email",
    header: "Correo electrónico",
  },
];
