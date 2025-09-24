import { listLeaders } from "@/actions/leaders/list.action";
import { useQuery } from "@tanstack/react-query";

export const useLeader = () => {
  const listLeadersQuery = useQuery({
    queryKey: ["leaders"],
    queryFn: () => listLeaders(),
  });

  return { listLeadersQuery };
};
