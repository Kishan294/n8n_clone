import { requireAuth } from "@/lib/auth-utils";
interface WorkflowId {
  params: Promise<{ workflowId: string }>;
}

const WorkflowId = async ({ params }: WorkflowId) => {
  await requireAuth();
  const { workflowId } = await params;
  return <div>{workflowId}</div>;
};

export default WorkflowId;
