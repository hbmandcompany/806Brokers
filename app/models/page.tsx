import type { Metadata } from "next";
import { ModelsPageContent } from "@/components/models/ModelsPageContent";

export const metadata: Metadata = {
  title: "Model Library",
  description:
    "Browse 806 Brokers' proprietary systematic trading models — filtered by strategy type and deployment status.",
};

export default function ModelsPage() {
  return <ModelsPageContent />;
}
