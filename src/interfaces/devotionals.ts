import { Column, Pagination } from "./common";

export interface ListDevotionals {
  data: Devotional[];
  pagination: Pagination;
}

export interface Devotional {
  id: number;
  title: string;
  content: string;
  imageUrl: string;
  created_at: Date;
}

export const ColumnListDevotionals: Column<Devotional>[] = [
  {
    key: "title",
    header: "Título",
  },
  {
    key: "content",
    header: "Contenido",
  },
  {
    key: "created_at",
    header: "Fecha de publicación",
  },
];
