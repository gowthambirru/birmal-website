import { SearchData } from "@/components/SearchData";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata("/products/");

export default function Layout({ children }: { children: React.ReactNode }) {
  return (
    <>
      <SearchData path="/products/" />
      {children}
    </>
  );
}
