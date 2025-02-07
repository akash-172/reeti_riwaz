import Link from "next/link";

interface PaginationProps {
  currentPage: number;
  totalPages: number;
  searchParams: Record<string, string | number | undefined>;
}

export default function Pagination({
  currentPage,
  totalPages,
  searchParams,
}: PaginationProps) {
  // Don't show pagination if only 1 page
  //   if (totalPages <= 1) return null;

  const hasNextPage = currentPage < totalPages;
  const hasPrevPage = currentPage > 1;

  return (
    <div className="flex justify-center items-center gap-4 mt-8">
      {hasPrevPage && (
        <Link
          href={`?${new URLSearchParams({
            ...searchParams,
            page: (currentPage - 1).toString(),
          }).toString()}`}
          className="px-4 py-2 bg-gray-200 rounded hover:bg-gray-300"
        >
          Previous
        </Link>
      )}

      <p className="text-muted-foreground">{`Page ${currentPage} of ${totalPages}`}</p>

      {hasNextPage && (
        <Link
          href={`?${new URLSearchParams({
            ...searchParams,
            page: (currentPage + 1).toString(),
          }).toString()}`}
          className="px-4 py-2 bg-gray-200 rounded hover:bg-gray-300"
        >
          Next
        </Link>
      )}
    </div>
  );
}
