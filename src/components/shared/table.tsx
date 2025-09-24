import {
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
  Table as TableUI,
} from "@/components/ui/table";
import { Column } from "../../interfaces/common";
import { Button } from "../ui/button";
import { Pencil, Trash } from "lucide-react";

interface TableProps<T> {
  data: T[];
  columns: Column<T>[];
  actions?: {
    onView?: (item: T) => void;
    onDelete?: (item: T) => void;
  };
}

function Table<T>({ data, columns, actions }: TableProps<T>) {
  return (
    <TableUI>
      <TableHeader>
        <TableRow>
          {columns.map((column) => (
            <TableHead
              className="uppercase font-bold text-[20px]"
              key={column.key.toString()}
            >
              {column.header}
            </TableHead>
          ))}
        </TableRow>
      </TableHeader>
      <TableBody>
        {data.map((item, index) => (
          <TableRow key={index}>
            {columns.map((column) => (
              <TableCell key={column.key.toString()}>
                {column.render ? column.render(item) : String(item[column.key])}
              </TableCell>
            ))}
            {actions && (
              <TableCell className="flex space-x-3 items-center max-w-[120px]">
                <Button
                  variant="ghost"
                  className="text-blue-500 hover:text-blue-400"
                  onClick={() => actions.onView?.(item)}
                >
                  <Pencil />
                  <span>Editar</span>
                </Button>
                <Button
                  variant="ghost"
                  className="text-red-500 hover:text-red-400"
                  onClick={() => actions.onDelete?.(item)}
                >
                  <Trash />
                  <span>Eliminar</span>
                </Button>
              </TableCell>
            )}
          </TableRow>
        ))}
      </TableBody>
    </TableUI>
  );
}

export default Table;
