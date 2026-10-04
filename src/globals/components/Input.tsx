import { useId, type ReactNode } from "react";

type InputProps = {
  id?: string;
  type?: string;
  label: string;
  classLabel?: string;
  classInput?: string;
  placeholder?: string;
  value?: number | string;
  onChange?: React.ChangeEventHandler<HTMLInputElement>;
  showIcon?: boolean;
  positionIcon?: 'left' | 'right';
  children?: ReactNode;
};

export const Input = ({
  type = "text",
  label,
  classLabel = "",
  classInput = "",
  placeholder = "",
  value,
  onChange,
  showIcon = true,
  positionIcon = 'left',
  children
}: InputProps) => {

  const inputId = useId();

  const iconPositionClasses =
    positionIcon === 'left'
      ? 'left-0 rounded-l-sm'
      : 'right-0 rounded-r-sm';

  const inputPadding =
    showIcon
      ? positionIcon === 'left'
        ? 'pl-12'
        : 'pr-12'
      : '';

  return (
    <label
      htmlFor={inputId}
      className={`flex flex-col gap-2 text-base font-bold text-blue-900/90 ${classLabel}`}
    >
      {label}

      <div className="relative flex items-center overflow-hidden outline rounded-sm">
        {showIcon && (
          <div className={`absolute top-0 bottom-0 text-gray-500 bg-blue-200 p-2.5 ${iconPositionClasses}`}>
            {children}
          </div>
        )}
        <input
          id={inputId}
          name={inputId}
          type={type}
          value={value}
          onChange={onChange}
          placeholder={placeholder}
          className={`w-full py-2 px-3 border-none rounded outline-none focus:ring-2 focus:ring-blue-400 ${inputPadding} ${classInput}`}
        />
      </div>
    </label>
  );
};
