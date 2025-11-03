interface ResultCalculatorProps {
  amount: number;
  term: number;
  rate: number;
  type: string;
  monthlyPayment: number;
}

export const ResultCalculator = ({ term, monthlyPayment }: ResultCalculatorProps) => {
  const totalRepay = monthlyPayment * term * 12;
  return (
    <section className="result-calculator p-6 md:p-8 flex flex-1 md:basis-3/5 bg-blue-950 md:rounded-bl-[3rem] text-white flex-col items-start justify-start text-center md:text-left">
      <h2 className="text-xl md:text-2xl font-medium mb-4 text-justify">Your Results</h2>
      <p className="text-sm md:text-base text-start text-pretty">Your results are shown below based on the information you provided. To adjust the results, edit the form and click "calculate repayments" again.</p>

      <article className="result-box bg-black/60 w-1/1 p-8 mt-8 flex items-start flex-col gap-2 rounded-2xl border-4 border-t-lime-400 border-l-0 border-r-0 border-b-0">
        <small className="text-base">Your monthly repayments</small>
        <span className="text-5xl text-lime-400 font-bold">${monthlyPayment.toLocaleString(undefined, { minimumFractionDigits: 2 })}</span>
        <hr />
        <small className="text-base">Total you'll repay over the term</small>
        <span className="text-3xl font-bold">${totalRepay.toLocaleString(undefined, { minimumFractionDigits: 2 })}</span>
      </article>
    </section>
  )
}