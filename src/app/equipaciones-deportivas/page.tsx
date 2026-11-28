import { ServicePage, serviceMetadata } from "@/components/sites/seritene/pages/ServicePage";
import { equipacionesPage } from "@/components/sites/seritene/pages/servicePages";

export const metadata = serviceMetadata(equipacionesPage);

export default function Page() {
  return <ServicePage page={equipacionesPage} />;
}
