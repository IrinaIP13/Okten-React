import type {CommentModel} from "./CommentModel.ts";

export interface CommentsResponseDummyjson {
    comments: CommentModel[],
    skip: number,
    total: number,
    limit: number
}