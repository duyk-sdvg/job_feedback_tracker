import { ComponentPropsWithRef, Dispatch, SetStateAction } from "react";

interface InputProps extends ComponentPropsWithRef<"input"> {
  className?: string;
  textLabel: string;
  isRequired?: boolean;
  setSortInput?: Dispatch<SetStateAction<string>>;
}

export default function Input({
  textLabel,
  className,
  setSortInput,
  isRequired = false,
  ...props
}: InputProps) {
  return (
    <label className={className}>
      {textLabel}
      {isRequired && " *"}
      {setSortInput ? (
        <input className="bg-surface p-2 rounded-xl border border-border  outline-none" onChange={(e) => setSortInput(e.target.value)} {...props} />
      ) : (
        <input className="bg-surface p-2 rounded-xl border border-border  outline-none" {...props} />
      )}
    </label>
  );
}
