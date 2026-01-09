import { Admin, Resource } from "react-admin";
import { Layout } from "./Layout";
import { dataProvider } from "./dataProvider";

import UserList from "./pages/users/user-list";
import UserShow from "./pages/users/user-show";
import UserEdit from "./pages/users/user-edit";
import UserCreate from "./pages/users/user-create";

import PostList from "./pages/posts/post-list";
import PostShow from "./pages/posts/post-show";
import PostEdit from "./pages/posts/post-edit";
import PostCreate from "./pages/posts/post-create";

import CommentList from "./pages/comments/comment-list";
import CommentShow from "./pages/comments/comment-show";
import CommentEdit from "./pages/comments/comment-edit";
import CommentCreate from "./pages/comments/comment-create";


export const App = () => (
    <Admin layout={Layout} dataProvider={dataProvider}>
        <Resource name="posts" list={PostList} show={PostShow} edit={PostEdit} create={PostCreate}/>
        <Resource name="comments" list={CommentList} show={CommentShow} edit={CommentEdit} create={CommentCreate}/>
        <Resource name="users" list={UserList} show={UserShow} edit={UserEdit} create={UserCreate}/>
    </Admin>
);
