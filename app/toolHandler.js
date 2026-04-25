import { TOOL_META as READ_TOOL_META, ARGUMENTS as READ_TOOL_ARGUMENTS, execTool as execReadTool } from './tools/read.js'

export async function handleToolCalls(response) {
   if (!response.choices || response.choices.length === 0) {
    throw new Error("no choices in response");
  }

  let toolCalls = response.choices[0].message.tool_calls;

  if(toolCalls == null || toolCalls.length == 0) {
    return {
        toolsProcessed: 0
    };
  }

  return {
    toolsProcessed: toolCalls.length,
    toolsResponse: toolCalls.map(tc => ({
        id: tc.id,
        content: handleToolCall(tc)
    }))
  }
}

async function handleToolCall(toolCall) {
    let functionName = toolCall.function.name;
    let functionArgs = JSON.parse(toolCall.function.arguments);
    
    switch(functionName) {
      case READ_TOOL_META.function.name: 
      {
        return await processReadToolCall(functionArgs)
      }

      default: 
        return;
    }
}

async function processReadToolCall(functionArgs) {
    return await execReadTool(functionArgs[READ_TOOL_ARGUMENTS.filePath]);
}