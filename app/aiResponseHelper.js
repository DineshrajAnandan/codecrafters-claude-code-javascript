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

  for(let toolCall of toolCalls) {
    handleToolCall(toolCall)
  }

  return {
    toolsProcessed: toolCalls.length
  }
}

async function handleToolCall(toolCall) {
    let functionName = toolCall.function.name;
    let functionArgs = JSON.parse(toolCall.function.arguments);
    
    switch(functionName) {
      case READ_TOOL_META.function.name: 
      {
        await processReadToolCall(functionArgs)
        break;
      }

      default: 
        break;
    }
}

async function processReadToolCall(functionArgs) {
    let content = await execReadTool(functionArgs[READ_TOOL_ARGUMENTS.filePath])
    console.log(content);
}