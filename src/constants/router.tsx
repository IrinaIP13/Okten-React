import {createBrowserRouter} from "react-router";
import App from "../App.tsx";
import {UsersPage} from "../pages/UsersPage.tsx";
import {PostsPage} from "../pages/PostsPage.tsx";
import {CommentsPage} from "../pages/CommentsPage.tsx";
import {JUsersComponent} from "../components/jsonplaceholder/JUsersComponent.tsx";
import {DUsersComponent} from "../components/dummyjson/DUsersComponent.tsx";
import {JPostsComponent} from "../components/jsonplaceholder/JPostsComponent.tsx";
import {DPostsComponent} from "../components/dummyjson/DPostsComponent.tsx";
import {JCommentsComponent} from "../components/jsonplaceholder/JCommentsComponent.tsx";
import {DCommentsComponent} from "../components/dummyjson/DCommentsComponent.tsx";


export const router = createBrowserRouter([
    {
        path: "/", element: <App/>,
        children: [
            {
                path: "users",
                children: [
                    {index: true, element: <UsersPage/>},
                    {path: "jsonplaceholder", element: <JUsersComponent/>},
                    {path: "dummyjson", element: <DUsersComponent/>}
                ]
            },
            {path: "posts",
                children: [
                    {index: true, element: <PostsPage/>},
                    {path: "jsonplaceholder", element: <JPostsComponent/>},
                    {path: "dummyjson", element: <DPostsComponent/>}
                ]},
            {path: "comments",
                children: [
                    {index: true, element: <CommentsPage/>},
                    {path: "jsonplaceholder", element: <JCommentsComponent/>},
                    {path: "dummyjson", element: <DCommentsComponent/>}
                ]}
        ]
    }
])