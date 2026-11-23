import { type GraphState } from "../graph.ts";

export function lowercase(state: GraphState): GraphState {
    const response = state.output.toLowerCase()

    return {
        ...state,
        output: response
    }
}