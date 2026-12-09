import { Dispatch, SetStateAction } from "react";
import Input from "./Input";
import Select from "./Select";
import { SortSelectVal } from "@/app/types/applications";

export default function SearchFilter({
  setSortSelect,
  setSortInput,
}: {
  setSortSelect: Dispatch<SetStateAction<SortSelectVal>>;
  setSortInput: Dispatch<SetStateAction<string>>;
}) {
  return (
    <div className="flex gap-2">
      <Input
        setSortInput={setSortInput}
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
 