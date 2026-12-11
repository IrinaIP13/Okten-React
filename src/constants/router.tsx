import {createBrowserRouter} from "react-router";
import App from "../App.tsx";
import {UsersComponent} from "../components/UsersComponent.tsx";
import {PostsComponent} from "../components/PostsComponent.tsx";
import {CommentsComponent} from "../components/CommentsComponent.tsx";
import {JUsers} from "../components/JUsers.tsx";
import {DUsers} from "../components/DUsers.tsx";
import {JPosts} from "../components/JPosts.tsx";
import {DPosts} from "../components/DPosts.tsx";
import {JComments} from "../components/JComments.tsx";


export const router = createBrowserRouter([
    {
        path: "", element: <App/>,
        children: [
            {
                path: "users/", element: <UsersComponent/>,
                children: [
                    {path: "jsonplaceholder", element: <JUsers/>},
                    {path: "dummyjson", element: <DUsers/>}
                ]
            },
            {path: "posts/", element: <PostsComponent/>,
                children: [
                    {path: "jsonplaceholder", element: <JPosts/>},
                    {path: "dummyjson", element: <DPosts/>}
                ]},
            {path: "comments/", element: <CommentsComponent/>,
                children: [
                    {path: "jsonplaceholder", element: <JComments/>},
                ]}
        ]
    }
])