'use client'

import { StatusFormatVal } from "@/app/types/applications";
import { Dispatch, SetStateAction, useState } from "react";

export default function FilterMenu({setStatusFormat}:{setStatusFormat:Dispatch<SetStateAction<StatusFormatVal>>}) {
  const [indSelectOpt, setIndSelectOpt] = useState(0)
  return (
    <div className="flex gap-6">
      {menuList.map((value, ind) => (
        <button
          value={valList[ind]}
          onClick={(e) => {
            setStatusFormat(e.currentTarget.value as StatusFormatVal)
            setIndSelectOpt(ind)
          }}
          className={`px-2 border-b-4 transition-transform ${indSelectOpt === ind ? "border-accent font-bold": "border-transparent"}`}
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
