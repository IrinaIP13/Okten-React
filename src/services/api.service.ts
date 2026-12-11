import type {JUser} from "../models/JUser.ts";
import type {JPost} from "../models/JPost.ts";
import type {JComment} from "../models/JComment.ts";
import type {User} from "../models/DUsers.ts";
import type {Post} from "../models/DPosts.ts";
import type {Comment} from "../models/DComments.ts";

export const jUserService = {
    getJUsers: async(): Promise<JUser[]> => {
        return await fetch('https://jsonplaceholder.typicode.com/users')
            .then(res => res.json())
    }
}

export const jPostService = {
    getPosts: async(): Promise<JPost[]> => {
        return await fetch('https://jsonplaceholder.typicode.com/posts')
            .then(res => res.json())
    }
}

export const jCommentService = {
    getComments: async(): Promise<JComment[]> => {
        return await fetch('https://jsonplaceholder.typicode.com/comments')
            .then(res => res.json())
    }
}

export const dUsersService = {
    getUsers: async(): Promise<User[]> => {
        return await fetch('https://dummyjson.com/users')
            .then(res => res.json().then(data => data.users))
    }
}

export const dPostsService = {
    getPosts: async(): Promise<Post[]> => {
        return await fetch('https://dummyjson.com/posts')
            .then(res => res.json().then(data => data.posts))
    }
}

export const dCommentsService = {
    getComments: async(): Promise<Comment[]> => {
        return await fetch('https://dummyjson.com/comments')
            .then(res => res.json().then(data => data.comments))
    }
}