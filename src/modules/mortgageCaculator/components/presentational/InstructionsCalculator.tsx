export const IntructionsCalculator = () => {
  return (
    <section className="instructions p-6 md:p-8 flex flex-1 md:basis-3/5 bg-blue-950 md:rounded-bl-[3rem] text-white flex-col items-center justify-center text-center md:text-left">
      <img src="/images/illustration-empty.svg" alt="Instructions repayments" className="size-40 md:size-50 aspect-square object-scale-down" />
      <h2 className="text-xl md:text-2xl font-medium mt-4 text-justify">Result shown here</h2>
      <p className="mt-2 text-sm md:text-base text-center text-pretty">Complete the form and click "calculate repayments" to see what your monthly repayments would be.</p>
    </section>
  )
}