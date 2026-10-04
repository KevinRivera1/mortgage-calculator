import { useState } from "react";
import { FormCalculator } from "../presentational/FormCalculator"
import { IntructionsCalculator } from "../presentational/InstructionsCalculator"
import { ResultCalculator } from "../presentational/ResultCaculator";
import type { MortgageFormData } from "../../domain/mortgageCalculator.types";
import { calculateMortgage } from "../../domain/mortgageCalculator";

const INITIAL_FORM_DATA: MortgageFormData = {
  amount: 0,
  term: 0,
  rate: 0,
  type: "1",
};

export const MortgageCalculatorContainer = () => {
  const [formData, setFormData] = useState<MortgageFormData>(INITIAL_FORM_DATA);

  const [result, setResult] = useState<number | null>(null);

  const handleChange = (
    name: keyof MortgageFormData,
    value: string | number
  ) => {
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleSubmit = () => {
    const mortgageResult = calculateMortgage(formData);

    if (!mortgageResult) {
      return;
    }

    setResult(mortgageResult.monthlyPayment);
  };

  const handleReset = () => {
    setFormData(INITIAL_FORM_DATA);
    setResult(null);
  };

  return (
    <section className="shadow-lg flex flex-col md:flex-row  md:rounded-2xl min-h-screen md:min-h-max overflow-hidden">
      <FormCalculator data={formData} onChange={handleChange} onSubmit={handleSubmit} onReset={handleReset} />
      {!result ? (
        <IntructionsCalculator />
      ) : (
        <ResultCalculator
          amount={formData.amount}
          term={formData.term}
          rate={formData.rate}
          type={formData.type}
          monthlyPayment={result}
        />
      )}
    </section>
  )
}