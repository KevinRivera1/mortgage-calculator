import type { MortgageFormData } from "./mortgageCalculator.types";

export const validateMortgageInput = (
  data: MortgageFormData
): boolean => {
  return (
    data.amount > 0 &&
    data.term > 0 &&
    data.rate > 0
  );
};