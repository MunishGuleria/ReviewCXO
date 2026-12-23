import { permanentRedirect } from "next/navigation";
import { getPublicVendorBySlug } from "@/lib/vendors";

interface Props {
  params: Promise<{ slug: string }>;
}

export default async function ITCompanyPage({ params }: Props) {
  const { slug } = await params;
  const vendor = getPublicVendorBySlug(slug);
  if (vendor) {
    permanentRedirect(`/vendors/${vendor.slug}`);
  }
  permanentRedirect("/vendors");
}
