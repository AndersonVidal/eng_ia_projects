import { type GraphState } from "../graph.ts";

export function fallback(state: GraphState): GraphState {
    const response = "Command not recognized. Try use upper ou lower in your prompt."

    return {
        ...state,
        output: response,
    }
}