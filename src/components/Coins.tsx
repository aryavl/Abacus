/** Shows a number from 0 to 9 as one big coin (5) and small coins (1). */
export default function Coins({ value }: { value: number }) {
  const small = value >= 5 ? value - 5 : value;
  return (
    <>
      {value >= 5 && <span className="coin big">5</span>}
      {Array.from({ length: small }, (_, i) => (
        <span key={i} className="coin">1</span>
      ))}
    </>
  );
}
