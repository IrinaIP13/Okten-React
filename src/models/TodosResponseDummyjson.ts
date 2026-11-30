import type {TodoModel} from "./TodoModel.ts";

export interface TodosResponseDummyjson {
    todos: TodoModel[],
    skip: number,
    total: number,
    limit: number
}