import { AIMessage } from "langchain";
import { type GraphState } from "../graph.ts";

export function chatResponse(state: GraphState): GraphState {
    const input = state.output
    const aiMessage = new AIMessage(input)

    return {
        ...state,
        messages: [
            ...state.messages,
            aiMessage
        ]
    }
}