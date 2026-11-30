import type {PostModel} from "./PostModel.ts";

export interface PostsResponseDummyjson {
    posts: PostModel[],
    skip: number,
    total: number,
    limit: number
}
