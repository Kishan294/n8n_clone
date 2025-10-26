import { requireAuth } from "@/lib/auth-utils";

interface CredentialIdProps {
  params: Promise<{ credentialId: string }>;
}

const CredentialId = async ({ params }: CredentialIdProps) => {
  await requireAuth();
  const { credentialId } = await params;
  return <div>{credentialId}</div>;
};

export default CredentialId;
