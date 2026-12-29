import { permanentRedirect } from "next/navigation";

export default function LegacyOverviewPage() {
  permanentRedirect("/experience#experience");
}
