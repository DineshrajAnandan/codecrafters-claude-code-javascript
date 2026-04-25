import fs from 'fs/promises';

export const ARGUMENTS = {
    filePath: "file_path",
    content: "content"
}

export const TOOL_META = {
  "type": "function",
  "function": {
    "name": "Write",
    "description": "Write content to a file",
    "parameters": {
      "type": "object",
      "required": [ARGUMENTS.filePath, ARGUMENTS.content],
      "properties": {
        [ARGUMENTS.filePath]: {
          "type": "string",
          "description": "The path of the file to write to"
        },
        [ARGUMENTS.content]: {
          "type": "string",
          "description": "The content to write to the file"
        }
      }
    }
  }
}


export async function execTool(filePath, content) {
    try {
        return await fs.writeFile(filePath, content);
    }
    catch (err) {
        console.log("Error writing file: ", err)
    }
    
    return "";    
}
