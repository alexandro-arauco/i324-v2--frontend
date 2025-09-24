"use client";
import { ColumnListLeaders } from "@/interfaces/leaders";
import Table from "../shared/table";
import { useLeader } from "@/hooks/useLeader";

const LeaderList = () => {
  const { listLeadersQuery } = useLeader();
  const { data, isLoading } = listLeadersQuery;

  if (isLoading) {
    return <div className="px-5 py-2">Loading...</div>;
  }

  return (
    <div className="px-5 py-2 w-full">
      <div className="p-4 rounded-md shadow-md bg-white">
        <Table
          data={data?.data ?? []}
          columns={ColumnListLeaders}
          actions={{
            onView: (item) => console.log(item),
            onDelete: (item) => console.log(item),
          }}
        />
      </div>
    </div>
  );
};

export default LeaderList;
