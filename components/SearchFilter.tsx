import { Dispatch, SetStateAction } from "react";
import Input from "./Input";
import Select from "./Select";
import { SortSelect } from "@/app/types/applications";

export default function SearchFilter({
  setSortSelect
}: {
  setSortSelect: Dispatch<SetStateAction<SortSelect>>;
}) {
  return (
    <div className="flex gap-2">
      <Input
        placeholder="Компания или должность"
        textLabel="Поиск"
        className="flex flex-col bg-muted"
      />
      <Select
        valueList={["created", "updated", "next_step"]}
        setSortSelect={setSortSelect}
        selectList={["Сначало новые", "Недавно обновлённые", "Ближайший шаг"]}
        textLabel="Сортировка"
      />
    </div>
  );
}
