import { ServicePage, serviceMetadata } from "@/components/sites/seritene/pages/ServicePage";
import { bordadoPage } from "@/components/sites/seritene/pages/servicePages";

export const metadata = serviceMetadata(bordadoPage);

export default function Page() {
  return <ServicePage page={bordadoPage} />;
}
