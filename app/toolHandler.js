import { TOOL_META as READ_TOOL_META, ARGUMENTS as READ_TOOL_ARGUMENTS, execTool as execReadTool } from './tools/read.js'
import { TOOL_META as WRITE_TOOL_META, ARGUMENTS as WRITE_TOOL_ARGUMENTS, execTool as execWriteTool } from './tools/write.js'
import { TOOL_META as BASH_TOOL_META, ARGUMENTS as BASH_TOOL_ARGUMENTS, execTool as execBashTool } from './tools/bash.js'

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

  let toolsResponse = [];

  for(let tc of toolCalls) {
    let content = await handleToolCall(tc);
    toolsResponse.push({ id: tc.id, content });
  }

  return {
    toolsProcessed: toolCalls.length,
    toolsResponse
  };
}

async function handleToolCall(toolCall) {
    let functionName = toolCall.function.name;
    let functionArgs = JSON.parse(toolCall.function.arguments);
    
    switch(functionName) {
      case READ_TOOL_META.function.name: 
      {
        return await processReadToolCall(functionArgs)
      }

      case WRITE_TOOL_META.function.name: 
      {
        return await processWriteToolCall(functionArgs)
      }

      case BASH_TOOL_META.function.name: 
      {
        return await processBashToolCall(functionArgs)
      }

      default: 
        return;
    }
}

async function processReadToolCall(functionArgs) {
    return await execReadTool(functionArgs[READ_TOOL_ARGUMENTS.filePath]);
}

async function processWriteToolCall(functionArgs) {
    return await execWriteTool(functionArgs[WRITE_TOOL_ARGUMENTS.filePath], functionArgs[WRITE_TOOL_ARGUMENTS.content]);
}

async function processBashToolCall(functionArgs) {
    return await execBashTool(functionArgs[BASH_TOOL_ARGUMENTS.command]);
}