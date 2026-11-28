import { ServicePage, serviceMetadata } from "@/components/sites/seritene/pages/ServicePage";
import { rotulacionVehiculosPage } from "@/components/sites/seritene/pages/servicePages";

export const metadata = serviceMetadata(rotulacionVehiculosPage);

export default function Page() {
  return <ServicePage page={rotulacionVehiculosPage} />;
}
