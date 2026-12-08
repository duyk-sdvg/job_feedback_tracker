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
        <input onChange={(e) => setSortInput(e.target.value)} {...props} />
      ) : (
        <input {...props} />
      )}
    </label>
  );
}
