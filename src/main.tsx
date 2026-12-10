import {createRoot} from 'react-dom/client'
import './index.css'
import {BrowserRouter, Route, Routes} from "react-router";
import {UsersComponent} from "./components/UsersComponent.tsx";
import {PostsComponent} from "./components/PostsComponent.tsx";
import {CommentsComponent} from "./components/CommentsComponent.tsx";
import {ProductsComponent} from "./components/ProductsComponent.tsx";
import App from "./App.tsx";
// import {RouterProvider} from "react-router";
// import {routes} from "./router/routes.tsx";


createRoot(document.getElementById('root')!).render(
    // <RouterProvider router={routes} />  // router object

    <BrowserRouter>
        <Routes>
            <Route path={"/"} element={<App/>}>
                <Route path={"users"} element={<UsersComponent/>}/>
                <Route path={"posts"} element={<PostsComponent/>}/>
                <Route path={"comments"} element={<CommentsComponent/>}/>
                <Route index={true} element={<ProductsComponent/>}/>
            </Route>
        </Routes>
    </BrowserRouter>
);
