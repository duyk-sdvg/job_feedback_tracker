import { StatusFormatVal } from "@/app/types/applications";
import { Dispatch, SetStateAction } from "react";

export default function FilterMenu({setStatusFormat}:{setStatusFormat:Dispatch<SetStateAction<StatusFormatVal>>}) {
  return (
    <div className="flex gap-4">
      {menuList.map((value, ind) => (
        <button
          value={valList[ind]}
          onClick={(e) => setStatusFormat(e.currentTarget.value as StatusFormatVal)}
          className="hover:bg-accent-hover"
          key={ind}
        >
          {value}
        </button>
      ))}
    </div>
  );
}

const valList = ["all", "saved", "responded", "interview", "offer", "refusal"];

const menuList = [
  "Все",
  "Сохранено",
  "Откликнулся",
  "Собеседование",
  "Оффер",
  "Отказ",
];
