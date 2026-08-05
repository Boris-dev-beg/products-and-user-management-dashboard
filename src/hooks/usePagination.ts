import { useState } from "react";

export default function usePagination<T>(datas: T[], itemsPerPage: number) {
  // ! States
  const [actualPage, setActualPage] = useState<number>(1);
  const numberOfPages = Math.ceil(datas.length / itemsPerPage);
  const start = (actualPage - 1) * itemsPerPage;
  const end = start + itemsPerPage;

  const productsToShow = datas.slice(start, end) || [10];

  // ! Functions
  const GotoNextPage = () =>
    setActualPage((p) => Math.min(p + 1, numberOfPages));
  const GoToPreviousPage = () => setActualPage((p) => Math.max(p - 1, 1));

  // ! Render
  return {
    productsToShow,
    actualPage,
    numberOfPages,
    GotoNextPage,
    GoToPreviousPage,
    setActualPage
  };
}
