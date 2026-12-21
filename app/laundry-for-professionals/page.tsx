import { AudiencePage, audienceMetadata } from "@/components/site/AudiencePage";
import { getAudience } from "@/lib/audiences";

const audience = getAudience("laundry-for-professionals");

export const metadata = audienceMetadata(audience);

export default function Page() {
  return <AudiencePage audience={audience} />;
}
