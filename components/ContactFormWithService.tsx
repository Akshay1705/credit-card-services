import LeadForm from "./LeadForm";

type Props = {
  searchParams: Promise<{ service?: string | string[] }>;
};

export default async function ContactFormWithService({ searchParams }: Props) {
  const { service } = await searchParams;
  const selected = Array.isArray(service) ? service[0] : service;

  return <LeadForm defaultService={selected} />;
}