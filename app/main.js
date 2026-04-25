import { LLMService } from './services/llm.js'
import { USER, TOOL} from './constants/role.js'
import { handleToolCalls } from './toolHandler.js'

function getPrompt() {
  const [, , flag, prompt] = process.argv;  
  
  if (flag !== "-p" || !prompt) {
    throw new Error("error: -p flag is required");
  }

  return prompt;
}

async function main() {
  const prompt = getPrompt();
  const llm = new LLMService();
  llm.messaage({ role: USER, content: prompt });

  while(true) {  
    const response = await llm.call();  
    // console.error("Logs from your program will appear here!");

    let { toolsProcessed, toolsResponse } = await handleToolCalls(response);

    if(toolsProcessed == 0) {
      console.log(response.choices[0].message.content);
      break;
    }

    for(let toolResponse of toolsResponse) {
      llm.messaage({
          role: TOOL,
          tool_call_id: toolResponse.id,
          content: toolResponse.content
        })
    }

  }
  
}

main();


