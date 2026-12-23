import { Metadata } from "next";
import { ProductsPage } from "@/components/pages/ProductsPage";

export const metadata: Metadata = {
  title: "Products",
  description: "SS chairs, MS chairs, dining tables, office tables, and custom industrial furniture.",
  alternates: { canonical: "/products" },
};

export default function Page() {
  return <ProductsPage />;
}
