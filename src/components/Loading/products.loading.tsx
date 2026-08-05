export default function Products_loading() {
  return (
    <>
      <LoadingRow />
      <LoadingRow />
      <LoadingRow />
      <LoadingRow />
      <LoadingRow />
    </>
  );
}
const loadingStyle =
  "flex bg-muted/10 animate-pulse rounded-xl h-10 w-full";

const LoadingRow = () => {
  return (
    <tr className="table-row_">
      <td className="px-2">
        <span className={`${loadingStyle} h-15 w-15! mx-auto rounded-full!`} />
      </td>
      <td className="px-2">
        <span className={loadingStyle}></span>
      </td>
      <td className="px-2">
        <span className={loadingStyle}></span>
      </td>
      <td className="px-2">
        <span className={loadingStyle}></span>
      </td>
      <td className="px-2">
        <span className={loadingStyle}></span>
      </td>
      <td className="px-2">
        <span className={loadingStyle}></span>
      </td>
      <td>
        <span className="flex gap-2 w-full items-center justify-center *:size-10 *:rounded-full *:shadow-none">
          <span className={`${loadingStyle} size-5 text-primary`} />
          <span className={`${loadingStyle} size-5 text-primary`} />
          <span
            className={`${loadingStyle} size-5 hover:text-danger-hover text-danger`}
          />
        </span>
      </td>
    </tr>
  );
};
