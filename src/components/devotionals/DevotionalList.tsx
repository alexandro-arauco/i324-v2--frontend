"use client";

import Table from "@/components/shared/table";
import { useDevotional } from "@/hooks/useDevotional";
import { ColumnListDevotionals } from "@/interfaces/devotionals";

const DevotionalList = () => {
  const { listDevotionalsQuery } = useDevotional();
  const { data, error, isLoading } = listDevotionalsQuery;

  if (isLoading) {
    return <div>Loading...</div>;
  }

  return (
    <div className="px-5 py-2 w-full">
      <div className="p-4 rounded-md shadow-md bg-white">
        <Table data={data?.data ?? []} columns={ColumnListDevotionals} />
      </div>
    </div>
  );
};

export default DevotionalList;
