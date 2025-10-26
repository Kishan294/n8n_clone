import { requireAuth } from "@/lib/auth-utils";

interface CredentialIdProps {
  params: Promise<{ executionId: string }>;
}

const ExecurionsId = async ({ params }: CredentialIdProps) => {
  await requireAuth();
  const { executionId } = await params;
  return <div>{executionId}</div>;
};

export default ExecurionsId;
