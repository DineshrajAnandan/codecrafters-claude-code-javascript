
import fs from 'fs/promises';

export const ARGUMENTS = {
    filePath: "file_path"
}

export const TOOL_META = {
    "type": "function",
    "function": {
        "name": "Read",
        "description": "Read and return the contents of a file",
        "parameters": {
        "type": "object",
        "properties": {
            [ARGUMENTS.filePath]: {
                "type": "string",
                "description": "The path to the file to read"
            }
        },
        "required": [ARGUMENTS.filePath]
        }
    }
    };

export async function execTool(filePath) {
    try {
        return await fs.readFile(filePath, 'utf-8');
    }
    catch (err) {
        console.log("Error reading file: ", err)
    }
    
    return "";    
}
