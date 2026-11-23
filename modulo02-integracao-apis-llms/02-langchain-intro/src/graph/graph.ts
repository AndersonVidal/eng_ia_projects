import { 
    END, 
    MessagesZodMeta, 
    START, 
    StateGraph 
} from "@langchain/langgraph"
import { withLangGraph } from "@langchain/langgraph/zod"
import { BaseMessage } from "langchain"
import { z } from "zod/v3"
import { identifyIntent } from "./nodes/identifyIntentNode.ts"
import { chatResponse } from "./nodes/chatResponseNode.ts"
import { lowercase } from "./nodes/lowercaseNode.ts"
import { uppercase } from "./nodes/uppercaseNode.ts"
import { fallback } from "./nodes/fallbackNode.ts"

const GraphState = z.object({
    messages: withLangGraph(
        z.custom<BaseMessage[]>(),
        MessagesZodMeta
    ),
    output: z.string(),
    command: z.enum(['uppercase', 'lowercase', 'unknown'])
})

export type GraphState = z.infer<typeof GraphState>

export function buildGraph() {
    const workflow = new StateGraph({
        stateSchema: GraphState
    })
    .addNode('identifyIntent', identifyIntent)
    .addNode('chatResponse', chatResponse)
    .addNode('lowercase', lowercase)
    .addNode('uppercase', uppercase)
    .addNode('fallback', fallback)
    .addEdge(START, "identifyIntent")
    .addConditionalEdges(
        "identifyIntent", 
        (state: GraphState) => {
            switch(state.command) {
                case 'uppercase':
                    return 'uppercase';
                case 'lowercase':
                    return 'lowercase';
                default:
                    return 'fallback';
            }
        },
        {
            "uppercase": "uppercase",
            "lowercase": "lowercase",
            "fallback": "fallback"
        } 
    )
    .addEdge("uppercase", "chatResponse")
    .addEdge("lowercase", "chatResponse")
    .addEdge("fallback", "chatResponse")
    .addEdge("chatResponse", END)

    return workflow.compile()
}
