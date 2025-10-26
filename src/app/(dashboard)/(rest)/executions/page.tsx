import { requireAuth } from "@/lib/auth-utils";
import React from "react";

const ExecutionsPage = async () => {
  await requireAuth();
  return <div>WorkflowPage</div>;
};

export default ExecutionsPage;
