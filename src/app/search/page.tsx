import Navbar from "@/components/navigation/Navbar";
import { SearchResults } from "@/components/search/SearchResults";

export default function SearchPage({
  searchParams,
}: {
  searchParams: { q: string };
}) {
  return (
    <>
      <Navbar />
      <main className="max-w-7xl mx-auto px-4 py-8">
        <SearchResults query={searchParams.q} />
      </main>
    </>
  );
}
