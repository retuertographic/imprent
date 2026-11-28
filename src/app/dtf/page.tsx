import { ServicePage, serviceMetadata } from "@/components/sites/seritene/pages/ServicePage";
import { dtfPage } from "@/components/sites/seritene/pages/servicePages";

export const metadata = serviceMetadata(dtfPage);

export default function Page() {
  return <ServicePage page={dtfPage} />;
}
