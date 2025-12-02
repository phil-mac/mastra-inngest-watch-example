import { MastraClient } from "@mastra/client-js";
import { inngest } from "./src/mastra/inngest/index.js";

const mastraClient = new MastraClient({
  baseUrl: "http://localhost:4111",
});

async function watchWorkflow(workflowId: string, runId: string) {
  const workflow = mastraClient.getWorkflow(workflowId);
  await workflow.watch({ runId }, (update) => {
    console.dir(update, { depth: null });
  });
}

const runId = "test-run-006";
watchWorkflow("incrementWorkflow", runId);

await inngest.send({
  name: "workflow.increment-workflow",
  data: {
    inputData: {
      value: 5,
    },
    runId,
  },
});
