import { ChevronLeft, ChevronRight } from "lucide-react";
import { SmallButton } from "./Buttons";

export const TabFooter = ({
  actualPage,
  numberOfPages,
  Next,
  Prev,
  ChangePage,
}: {
  actualPage: number;
  numberOfPages: number;
  Next: () => void;
  Prev: () => void;
  ChangePage: (b : number) => void;
}) => {
  return (
    <div className="w-full flex gap-4 justify-between items-center">
      <h2 className="text-muted text-sm">
        Page {actualPage} sur {numberOfPages}
      </h2>
      <Pagination
        actualPage={actualPage}
        numberOfPages={numberOfPages}
        Next={Next}
        Prev={Prev}
        ChangePage={ChangePage}
      />
    </div>
  );
};

const Temp = () => {
  return (
    <div className="flex gap-4">
      {/* Directon btn */}
      <SmallButton onClick={Prev}>
        <ChevronLeft />
      </SmallButton>

      {/* Number */}
      <SmallButton isActive>1</SmallButton>
      <SmallButton>2</SmallButton>
      <SmallButton>3</SmallButton>

      {/*  Dots */}
      <SmallButton>...</SmallButton>
      {/* Numbers */}
      <SmallButton>20</SmallButton>

      {/* Directoni Btn */}
      <SmallButton onClick={Next}>
        <ChevronRight />
      </SmallButton>
    </div>
  );
};

const Pagination = ({
  actualPage,
  numberOfPages,
  Next,
  Prev,
  ChangePage,
}: {
  actualPage: number;
  numberOfPages: number;
  Next: () => void;
  Prev: () => void;
  ChangePage: (a: number) => void;
}) => {
  // ! Fonctions pour les numeros de page avec les "..."
  const getPages = () => {
    const pages = [];
    const maxBtn = 7;

    if (numberOfPages <= maxBtn) {
      // ? Si peu de pages, Tout afficher
      for (let i = 1; i < numberOfPages; i++) pages.push(i);
    } else {
      pages.push(1);

      if (actualPage > 3) pages.push("..."); // ? Mettre les "..." au debut

      // ? Pages autour de la page actuelle
      const start = Math.max(2, actualPage - 1);
      const end = Math.min(numberOfPages - 1, actualPage + 1);

      for (let i = start; i <= end; i++) pages.push(i);

      if (actualPage < numberOfPages - 2) pages.push("...");

      pages.push(numberOfPages); // ? Afficher le dernier chiffre
    }
    return pages;
  };

  return (
    <div className="flex items-center justify-center gap-2 mt-6">
      <button
        onClick={Prev}
        disabled={actualPage === 1}
        className="px-3 py-2 rounded-lg border disabled:opacity-50 disabled:cursor-not-allowed hover:bg-gray-100"
      >
        <ChevronLeft />
      </button>

      {getPages().map((page, index) =>
        page === "..." ? (
          <span key={index} className="px-2">
            {page}
          </span>
        ) : (
          <button
            key={index}
            onClick={() => ChangePage(page as number)}
            className={`px-3 py-2 rounded-lg border ${
              actualPage === page
                ? "bg-blue-600 text-white border-blue-600"
                : "hover:bg-gray-100"
            }`}
          >
            {page}
          </button>
        ),
      )}

      <button
        onClick={Next}
        disabled={actualPage === numberOfPages}
        className="px-3 py-2 rounded-lg border disabled:opacity-50 disabled:cursor-not-allowed hover:bg-gray-100"
      >
        <ChevronRight />
      </button>
    </div>
  );
};
