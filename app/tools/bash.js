
export const ARGUMENTS = {
    command: 'command'
}

export const TOOL_META = {
  "type": "function",
  "function": {
    "name": "Bash",
    "description": "Execute a shell command",
    "parameters": {
      "type": "object",
      "required": [ARGUMENTS.command],
      "properties": {
        [ARGUMENTS.command]: {
          "type": "string",
          "description": "The command to execute"
        }
      }
    }
  }
}

export async function execTool(command) {
    try {
        const { exec } = await import('child_process');
        const output = await new Promise((resolve, reject) => {
            exec(command, { maxBuffer: 10 * 1024 * 1024 }, (_err, stdout, stderr) => {
                resolve(stdout + stderr);
            });
        });
        return output;
    }
    catch (err) {
        console.log("Error executing command: ", err)
        return `Error: ${err.message}`;
    }
}