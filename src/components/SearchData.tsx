import { BRAND_CONFIG as brand } from "@/config/brand";
import { origin, pages, type SitePath } from "@/lib/seo";

const { contacts } = brand;
const { address } = contacts;
const manufacturer = {
  "@type": "Organization",
  "@id": origin + "/#manufacturer",
  name: "Birrumalae Pharma Private Limited",
  legalName: brand.companyLegalName,
  alternateName: "Birrumalae Pharma Pvt Ltd",
  url: origin + "/about/",
  telephone: contacts.primaryPhone.replaceAll(" ", ""),
  email: contacts.email,
  address: {
    "@type": "PostalAddress",
    streetAddress: [address.line1, address.line2].join(", "),
    addressLocality: address.city,
    addressRegion: address.state,
    postalCode: address.pincode,
    addressCountry: "IN",
  },
  brand: {
    "@type": "Brand",
    "@id": origin + "/#brand",
    name: brand.name,
    alternateName: "Birmal Floor Cleaner",
    url: origin + "/",
    logo: origin + "/logo.png",
  },
};

const site = {
  "@type": "WebSite",
  "@id": origin + "/#website",
  url: origin + "/",
  name: brand.name,
  alternateName: ["Birmal Floor Cleaner", brand.fullName, "birmal.in"],
  inLanguage: "en-IN",
  about: { "@id": manufacturer.brand["@id"] },
  publisher: { "@id": manufacturer["@id"] },
};

// The public catalogue lists MRPs. Do not assert a selling price or live stock.
function productGroup() {
  return {
    "@type": "ProductGroup",
    "@id": origin + "/products/#floor-cleaner",
    url: origin + "/products/",
    name: "BIRMAL Concentrated Pine Floor Cleaner",
    description: pages["/products/"].description,
    image: origin + "/images/products/bottle-lineup.webp?v=200ml-2",
    brand: { "@id": manufacturer.brand["@id"] },
    manufacturer: { "@id": manufacturer["@id"] },
    variesBy: ["https://schema.org/size"],
    productGroupID: "birmal-pine-floor-cleaner",
    hasVariant: brand.products.map((pack) => ({
      "@type": "Product",
      name: "BIRMAL Pine Floor Cleaner " + pack.volume,
      url: origin + "/products/?size=" + pack.id,
      size: pack.volume,
      brand: { "@id": manufacturer.brand["@id"] },
      image: origin + pack.image,
      description: pack.description,
      additionalProperty: {
        "@type": "PropertyValue",
        name: "Maximum retail price (INR)",
        value: pack.mrp,
      },
    })),
  };
}

export function SearchData({ path }: { path: SitePath }) {
  const { title, description, label } = pages[path];
  const url = origin + path;
  const page = {
    "@type": path === "/contact/" ? "ContactPage" : path === "/about/" ? "AboutPage" : "WebPage",
    "@id": url + "#page",
    name: title,
    description,
    url,
    isPartOf: { "@id": site["@id"] },
    inLanguage: "en-IN",
    ...(path === "/" && { mainEntity: { "@id": manufacturer.brand["@id"] } }),
    ...(path === "/about/" && { mainEntity: { "@id": manufacturer["@id"] } }),
    ...(path === "/products/" && { mainEntity: productGroup() }),
    ...(path !== "/" && {
      breadcrumb: {
        "@type": "BreadcrumbList",
        itemListElement: [
          { name: brand.name, item: site.url },
          { name: label, item: url },
        ].map((entry, i) => ({ "@type": "ListItem", position: i + 1, ...entry })),
      },
    }),
  };
  const data = { "@context": "https://schema.org", "@graph": [manufacturer, site, page] };
  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(data).replace(/</g, "\\u003c") }}
    />
  );
}
