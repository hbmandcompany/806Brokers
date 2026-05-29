import type { Metadata } from "next";
import { AccessForm } from "@/components/access/AccessForm";

export const metadata: Metadata = {
  title: "Request Access",
  description:
    "Apply for general partnership access to 806 Brokers' proprietary trading infrastructure and model library.",
};

export default function AccessPage() {
  return <AccessForm />;
}
