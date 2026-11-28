import { ServicePage, serviceMetadata } from "@/components/sites/seritene/pages/ServicePage";
import { serigrafiaPage } from "@/components/sites/seritene/pages/servicePages";

export const metadata = serviceMetadata(serigrafiaPage);

export default function Page() {
  return <ServicePage page={serigrafiaPage} />;
}
