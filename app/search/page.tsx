import SearchScreen from "@/components/search/SearchScreen";

export default function Page({ searchParams }: { searchParams: { q?: string } }) {
  return <SearchScreen initialQuery={searchParams?.q ?? ""} />;
}


