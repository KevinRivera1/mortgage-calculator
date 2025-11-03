import { useId } from "react";

interface InputRadioProps {
  id?: string;
  label: string;
  name?: string
  value: string;
  onChange?: React.ChangeEventHandler<HTMLInputElement>;
  checked?: boolean;
  className?: string;
}

export const InputRadio = ({label, name = "radio-group", value, checked = false, onChange, className }: InputRadioProps) => {
  const inputRadioId = useId()
  return (
    <label htmlFor={inputRadioId} className={`outline-1 p-2 flex gap-2 rounded-sm font-bold text-base ${className}`}>
      <input type="radio" name={name} id={inputRadioId} value={value} checked={checked} onChange={onChange} />
      {label}
    </label>
  )
}