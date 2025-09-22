import { ListDevotionals } from "@/interfaces/devotionals";
import { api } from "@/lib/api";

export const listDevotionals = async () => {
  try {
    const { data } = await api.get<ListDevotionals>("/devotionals/list");
    return data;
  } catch (error) {
    console.log(JSON.stringify(error, null, 2));
    if (error instanceof Error) {
      throw new Error(error.message);
    } else {
      throw new Error("An unknown error occurred");
    }
  }
};
