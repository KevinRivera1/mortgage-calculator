export type MortgageType = "1" | "2";

export type MortgageFormData = {
  amount: number;
  term: number;
  rate: number;
  type: MortgageType;
};

export type MortgageResult = {
  monthlyPayment: number;
};
