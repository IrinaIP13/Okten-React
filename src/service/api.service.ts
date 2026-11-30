import type {PostsResponseDummyjson} from "../models/PostsResponseDummyjson.ts";
import type {PostModel} from "../models/PostModel.ts";
import type {TodosResponseDummyjson} from "../models/TodosResponseDummyjson.ts";
import type {TodoModel} from "../models/TodoModel.ts";
import type {CommentModel} from "../models/CommentModel.ts";
import type {CommentsResponseDummyjson} from "../models/CommentsResponseDummyjson.ts";
import type {ProductsResponseDummyjson} from "../models/ProductsResponseDummyjson.ts";
import type {ProductModel} from "../models/ProductModel.ts";

const endpointPosts = import.meta.env.VITE_API_BASE_URL + '/posts';
const endpointTodos = import.meta.env.VITE_API_BASE_URL + '/todos';
const endpointComments = import.meta.env.VITE_API_BASE_URL + '/comments';
const endpointProducts = import.meta.env.VITE_API_BASE_URL + '/products';

const loadPosts = async () : Promise<PostModel[]> => {
  const response: PostsResponseDummyjson = await fetch(endpointPosts)
      .then(value => value.json());

  return response.posts;
};

const loadTodos = async () : Promise<TodoModel[]> => {
    const response: TodosResponseDummyjson = await fetch(endpointTodos)
        .then(value => value.json());

    return response.todos;
};

const loadComments = async () : Promise<CommentModel[]> => {
    const response: CommentsResponseDummyjson = await fetch(endpointComments)
        .then(value => value.json());

    return response.comments;
};

const loadProducts = async () : Promise<ProductModel[]> => {
    const response: ProductsResponseDummyjson = await fetch(endpointProducts)
        .then(value => value.json());

    return response.products;
};

export {
  loadPosts, loadTodos, loadComments, loadProducts
};