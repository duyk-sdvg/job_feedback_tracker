import { SortSelectVal } from "@/app/types/applications";
import {
  ChangeEvent,
  ComponentPropsWithRef,
  Dispatch,
  SetStateAction,
} from "react";

interface SelectProps extends ComponentPropsWithRef<"select"> {
  className?: string;
  selectList: string[];
  valueList?: string[];
  textLabel: string;
  setSortSelect?: Dispatch<SetStateAction<SortSelectVal>>;
}

export default function Select({
  textLabel,
  selectList,
  valueList,
  className,
  setSortSelect,
  ...props
}: SelectProps) {
  return (
    <label className={className}>
      {textLabel}

      {setSortSelect && valueList ? (
        <select className="bg-surface p-2 py-2.5 rounded-xl border border-border outline-none"
          {...props}
          onChange={(e) => setSortSelect(e.target.value as SortSelectVal)}
        >
          {selectList.map((val, ind) => (
            <option key={ind} value={valueList[ind]}>
              {val}
            </option>
          ))}
        </select>
      ) : (
        <select className="bg-surface p-2 py-2.5 rounded-xl border border-border outline-none" {...props}>
          {selectList.map((val, ind) => (
            <option key={ind}>{val}</option>
          ))}
        </select>
      )}
    </label>
  );
}
