import type React from "react"
import IconCalculator from "../../../../assets/icons/IconCalculator"
import { IconCalendar } from "../../../../assets/icons/IconCalendar"
import { IconMoney } from "../../../../assets/icons/IconMoney"
import { IconPercentage } from "../../../../assets/icons/IconPercentage"
import { Button } from "../../../../globals/components/Button"
import { InputRadio } from "../../../../globals/components/InpuRadio"
import { Input } from "../../../../globals/components/Input"
import type { MortgageFormData } from "../../domain/mortgageCalculator.types"

type FormProps = {
  data: MortgageFormData;
  onChange: (
    name: keyof MortgageFormData,
    value: string | number
  ) => void;
  onSubmit: () => void;
  onReset: () => void;
};

export const FormCalculator = ({ data, onChange, onSubmit, onReset }: FormProps) => {

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onSubmit();
  }

  const displayValue = (value:number) => {
    return value === 0 ? "" : value;
  }

  return (
    <form className="flex flex-col gap-4 flex-1 text-blue-900 px-6 py-12 md:p-8 md:basis-3/5" onSubmit={handleSubmit}>
      <header className="flex flex-col items-start gap-4 md:flex-row md:items-end md:justify-between">
        <h1 className="font-bold text-xl">Mortgage Calculator</h1>
        <Button id="btn-reset" type="reset" label="Clear All" className="text-sm underline text-blue-700 hover:text-blue-900 transition-colors" onClick={onReset} />
      </header>
      <Input type="number" label="Mortgage Amount" placeholder="e.g. 300000" value={displayValue(data.amount)} onChange={(e) => onChange?.("amount", Number(e.target.value))}>
        <IconMoney className="size-5 font-bold text-blue-900" />
      </Input>
      <section className="formData flex flex-col gap-4">
        <div className="flex flex-col gap-4 md:flex-row md:gap-6">
          <Input type="number" label="Mortgage Term" placeholder="e.g. 25" classInput="md:flex-1" positionIcon="right" value={displayValue(data.term)} onChange={(e) => onChange?.("term", Number(e.target.value))}>
            <IconCalendar className="size-5 font-bold text-blue-900" />
          </Input>
          <Input type="number" label="Interest Rate" placeholder="e.g. 5.25" classInput="md:flex-1" positionIcon="right" value={displayValue(data.rate)} onChange={(e) => onChange?.("rate", Number(e.target.value))}>
            <IconPercentage className="size-5 font-bold text-blue-900" />
          </Input>
        </div>
      </section>
      <section className="mortgageType flex flex-col gap-4">
        <span className="font-bold text-base">Mortgage Type</span>
        <InputRadio name="mortgageType" label="Repayment" value="1" checked={data.type === "1"} onChange={(e) => onChange?.("type", e.target.value)} />
        <InputRadio name="mortgageType" label="Interest Only" value="2" checked={data.type === "2"} onChange={(e) => onChange?.("type", e.target.value)} />
      </section>
      <footer className="btn-actions">
        <Button id="btn-submit" type="submit" label="Calculate Repayments" iconPosition="left" iconShow className="bg-yellow-400 rounded-full px-4 py-2 font-bold flex gap-4 items-center justify-center cursor-pointer w-full md:justify-center lg:w-1/2"><IconCalculator /> </Button>
      </footer>
    </form>
  )
}