import DevotionalList from "@/components/devotionals/DevotionalList";
import { Button } from "@/components/ui/button";

export default function Home() {
  return (
    <>
      <div className="flex flex-row px-5 py-2 justify-between items-center">
        <div className="text-3xl font-bold">Devocionales</div>
        <Button className="bg-red-500 hover:bg-red-400 text-white font-bold">
          Nuevo Devocional
        </Button>
      </div>
      <DevotionalList />
    </>
  );
}
