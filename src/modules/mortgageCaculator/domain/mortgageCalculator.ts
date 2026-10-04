
import type { MortgageFormData, MortgageResult } from "./mortgageCalculator.types";
import { validateMortgageInput } from "./mortgageCalculator.validation";

export const calculateMortgage = (
  data: MortgageFormData
): MortgageResult | null => {
  if (!validateMortgageInput(data)) {
    return null;
  }

  const { amount, term, rate, type } = data;

  const monthlyRate = rate / 100 / 12;
  const totalPayments = term * 12;

  const monthlyPayment =
    type === "1"
      ? (amount * monthlyRate) /
        (1 - Math.pow(1 + monthlyRate, -totalPayments))
      : amount * monthlyRate;

  return {
    monthlyPayment,
  };
};