"use client";
import React, { useState } from "react";
import { useRouter } from "next/navigation";

interface PaginationProps {
  totalProducts: number;
}

const Pagination: React.FC<PaginationProps> = ({ totalProducts }) => {
  const productsPerPage = 12;
  const totalPages = Math.ceil(totalProducts / productsPerPage);

  const [currentPage, setCurrentPage] = useState(1);
  const router = useRouter();

  const handlePageClick = (page: number) => {
    setCurrentPage(page);
    // Navigate to the page using router (optional)
    router.push(`?page=${page}`);
  };

  return (
    <div className="flex items-center justify-center space-x-2 mt-4">
      {/* Previous Button */}
      <button
        onClick={() => currentPage > 1 && handlePageClick(currentPage - 1)}
        className="px-4 py-2 text-sm font-medium text-gray-500 bg-white border border-gray-300 rounded-md hover:bg-gray-100 hover:text-gray-700 disabled:opacity-50 disabled:cursor-not-allowed"
        disabled={currentPage === 1}
      >
        Previous
      </button>

      {/* Page Numbers */}
      {Array.from({ length: totalPages }, (_, index) => index + 1).map(
        (page) => (
          <button
            key={page}
            onClick={() => handlePageClick(page)}
            className={`px-4 py-2 text-sm font-medium border rounded-md hover:bg-gray-100 hover:text-gray-700 ${
              page === currentPage
                ? "text-white bg-primary border-primary"
                : "text-gray-500 bg-white border-gray-300"
            }`}
          >
            {page}
          </button>
        )
      )}

      {/* Next Button */}
      <button
        onClick={() =>
          currentPage < totalPages && handlePageClick(currentPage + 1)
        }
        className="px-4 py-2 text-sm font-medium text-gray-500 bg-white border border-gray-300 rounded-md hover:bg-gray-100 hover:text-gray-700 disabled:opacity-50 disabled:cursor-not-allowed"
        disabled={currentPage === totalPages}
      >
        Next
      </button>
    </div>
  );
};

export default Pagination;
