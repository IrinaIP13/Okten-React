export type User = {
    id: number;
    username: string;
    fullName: string;
}

export type CommentModel = {
    id: number;
    body: string;
    postId: number;
    likes: number;
    user: User;
}