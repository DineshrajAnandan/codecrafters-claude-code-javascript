import OpenAI from "openai";
import { TOOL_META as READ_TOOL_META } from '../tools/read.js'
import { TOOL_META as WRITE_TOOL_META } from '../tools/write.js'
import { TOOL_META as BASH_TOOL_META } from '../tools/bash.js'

export class LLMService {
    client;

    model = "anthropic/claude-haiku-4.5";
    tools = [ READ_TOOL_META, WRITE_TOOL_META, BASH_TOOL_META ];
    messages = [];        

    constructor() {
        this.initClient();
    }

    initClient() {
        const apiKey = process.env.OPENROUTER_API_KEY;
        const baseURL = process.env.OPENROUTER_BASE_URL ?? "https://openrouter.ai/api/v1";


        if (!apiKey) {
            throw new Error("OPENROUTER_API_KEY is not set");
        }

        this.client = new OpenAI({
            apiKey: apiKey,
            baseURL: baseURL,
        });
    }

    messaage(msg) {
        this.messages.push(msg);
    }

    async call() {
        let response = await this.client.chat.completions.create({
            model: this.model,
            messages: this.messages,
            tools: this.tools
        });

        if (!response.choices || response.choices.length === 0) {
            throw new Error("no choices in response");
        }

        this.messaage(response.choices[0].message);

        return response;
    }


}

