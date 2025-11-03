import { useState } from "react";
import { FormCalculator } from "../presentational/FormCalculator"
import { IntructionsCalculator } from "../presentational/InstructionsCalculator"
import { ResultCalculator } from "../presentational/ResultCaculator";


export const MortgageCalculatorContainer = () => {
  const [formData, setFormData] = useState({
    amount: 0,
    term: 0,
    rate: 0,
    type: "1"
  });

  const [result, setResult] = useState<number | null>(null);

  const handleChange = (name: string, value: string | number) => {
    setFormData((prev) => ({
      ...prev,
      [name]: value
    }))
  }

  const handleSubmit = () => {
    const { amount, term, rate, type } = formData;
    if (!amount || !term || !rate) return;

    const monthlyRate = rate / 100 / 12;
    const totalPayments = term * 12;

    let monthlyPayment = 0;

    if (type === "1") {
      monthlyPayment =
        (amount * monthlyRate) /
        (1 - Math.pow(1 + monthlyRate, -totalPayments));
    } else {
      monthlyPayment = amount * monthlyRate;
    }

    setResult(monthlyPayment);
  };

  const handleReset = () => {
    setFormData({
      amount: 0,
      term: 0,
      rate: 0,
      type: "1",
    });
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