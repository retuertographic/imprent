import { ServicePage, serviceMetadata } from "@/components/sites/seritene/pages/ServicePage";
import { viniloEscaparatesPage } from "@/components/sites/seritene/pages/servicePages";

export const metadata = serviceMetadata(viniloEscaparatesPage);

export default function Page() {
  return <ServicePage page={viniloEscaparatesPage} />;
}
