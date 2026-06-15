"use client";

import clsx from "clsx";

interface AppPaginationProps {
  currentPage: number;
  totalPages: number;
  onPageChange: (page: number) => void;
  className?: string;
}

export function AppPagination({
  currentPage,
  totalPages,
  onPageChange,
  className,
}: AppPaginationProps) {
  const safeTotal = Math.max(totalPages, 1);
  const pages = Array.from({ length: safeTotal }, (_, index) => index + 1);
  const canGoPrevious = currentPage > 1;
  const canGoNext = currentPage < safeTotal;

  return (
    <div
      className={clsx(
        "flex items-center justify-center gap-2 text-sm py-3 my-4 text-[#8A94A6]",
        className,
      )}
    >
      <button
        type="button"
        disabled={!canGoPrevious}
        onClick={() => onPageChange(currentPage - 1)}
        className={clsx(
          "cursor-pointer px-2 py-1",
          !canGoPrevious && "cursor-not-allowed opacity-50",
        )}
      >
        Previous
      </button>

      {pages.slice(0, 3).map((page) => (
        <button
          key={page}
          type="button"
          onClick={() => onPageChange(page)}
          className={clsx(
            "cursor-pointer px-2 py-1",
            currentPage === page
              ? "rounded-md border border-[var(--border)] bg-white text-[#111827]"
              : "",
          )}
        >
          {page}
        </button>
      ))}

      {safeTotal > 3 ? <span>...</span> : null}

      <button
        type="button"
        disabled={!canGoNext}
        onClick={() => onPageChange(currentPage + 1)}
        className={clsx(
          "cursor-pointer px-2 py-1 text-[#111827]",
          !canGoNext && "cursor-not-allowed opacity-50",
        )}
      >
        Next
      </button>
    </div>
  );
}
