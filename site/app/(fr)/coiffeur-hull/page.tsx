import { LocalLandingPage } from "@/components/LocalLandingPage";
import { coiffeurLandingMetadata } from "@/lib/local-landing";

export const metadata = coiffeurLandingMetadata();

export default function Page() {
  return <LocalLandingPage locale="fr" variant="coiffeur" />;
}
