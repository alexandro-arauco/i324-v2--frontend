import { listDevotionals } from "@/actions/devotionals/list.action";
import { useQuery } from "@tanstack/react-query";

export const useDevotional = () => {
  const listDevotionalsQuery = useQuery({
    queryKey: ["devotionals"],
    queryFn: () => listDevotionals(),
  });

  return { listDevotionalsQuery };
};
