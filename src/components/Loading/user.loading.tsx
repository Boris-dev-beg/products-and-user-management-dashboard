const loadingStyle = "flex bg-muted/10 animate-pulse rounded-xl";

const LoadingRow = () => {
  return (
    <tr className="border-b border-border/50 *:py-4">
      <td className="w-fit">
        <div className="flex items-center justify-start gap-4 w-fit">
          <span className={`${loadingStyle} rounded-full h-12 w-12 shrink-0`} />

          <div className="flex flex-col gap-2 w-40">
            <div className={`${loadingStyle} h-4 w-3/4`} />
            <div className={`${loadingStyle} h-3 w-1/2`} />
            <div className={`${loadingStyle} h-3 w-2/3`} />
          </div>
        </div>
      </td>

      <td className="text-center">
        <div className="flex flex-col items-center gap-2 my-auto">
          <div className={`${loadingStyle} h-4 w-24`} />
          <div className={`${loadingStyle} h-3 w-16`} />
        </div>
      </td>

      <td className="text-right">
        <span className={`${loadingStyle} rounded-lg h-9 w-9 ml-auto`} />
      </td>
    </tr>
  );
};

export default function User_loading({ count = 3 }: { count?: number }) {
  return (
    <>
      {Array.from({ length: count }).map((_, index) => (
        <LoadingRow key={index} />
      ))}
    </>
  );
}
