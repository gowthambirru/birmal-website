import { SearchData } from "@/components/SearchData";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata("/gallery/");

export default function Layout({ children }: { children: React.ReactNode }) {
  return (
    <>
      <SearchData path="/gallery/" />
      {children}
    </>
  );
}
