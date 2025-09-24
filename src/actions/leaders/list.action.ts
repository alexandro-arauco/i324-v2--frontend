import { ListLeaders } from "@/interfaces/leaders";
import { api } from "@/lib/api";

export const listLeaders = async () => {
  try {
    const { data } = await api.get<ListLeaders>("/leaders");
    return data;
  } catch (error) {
    if (error instanceof Error) {
      throw new Error(error.message);
    } else {
      throw new Error("An unknown error occurred");
    }
  }
};
