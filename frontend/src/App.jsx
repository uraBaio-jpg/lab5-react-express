import {
    BrowserRouter,
    Routes,
    Route,
    Link,
    useParams,
    useNavigate
} from "react-router-dom";

import { useEffect, useState } from "react";
import "./App.css";

function HomePage() {
    const [posts, setPosts] = useState([]);
    const [title, setTitle] = useState("");
    const [body, setBody] = useState("");

    async function fetchPosts() {
        const response = await fetch("http://localhost:5000/api/posts");
        const data = await response.json();

        setPosts(data);
    }

    async function addPost(event) {
        event.preventDefault();

        await fetch("http://localhost:5000/api/posts", {
            method: "POST",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify({
                title: title,
                body: body
            })
        });

        setTitle("");
        setBody("");

        fetchPosts();
    }

    useEffect(() => {
        fetchPosts();
    }, []);

    return (
        <div className="container">
            <h1>Електричні компоненти</h1>

            <form className="form" onSubmit={addPost}>
                <input
                    type="text"
                    placeholder="Назва компонента"
                    value={title}
                    onChange={(event) => setTitle(event.target.value)}
                />

                <textarea
                    placeholder="Коротка характеристика"
                    value={body}
                    onChange={(event) => setBody(event.target.value)}
                />

                <button type="submit">
                    Додати компонент
                </button>
            </form>

            <div className="posts">
                {posts.map((post) => (
                    <Link
                        to={`/post/${post.id}`}
                        className="card-link"
                        key={post.id}
                    >
                        <div className="card">
                            <h2>{post.title}</h2>
                            <p>{post.body}</p>
                        </div>
                    </Link>
                ))}
            </div>
        </div>
    );
}

function PostPage() {
    const { id } = useParams();
    const navigate = useNavigate();

    const [post, setPost] = useState(null);

    async function fetchPost() {
        const response = await fetch(`http://localhost:5000/api/posts/${id}`);
        const data = await response.json();

        setPost(data);
    }

    async function deletePost() {
        await fetch(`http://localhost:5000/api/posts/${id}`, {
            method: "DELETE"
        });

        navigate("/");
    }

    useEffect(() => {
        fetchPost();
    }, [id]);

    if (!post) {
        return <h1>Завантаження...</h1>;
    }

    return (
        <div className="container">
            <div className="post-page">
                <Link to="/" className="back-button">
                    Назад до карток
                </Link>

                <h1>{post.title}</h1>

                <p className="component-id">
                    ID компонента: {post.id}
                </p>

                <div className="info-box">
                    <h3>Характеристика</h3>

                    <p className="component-description">
                        {post.body}
                    </p>
                </div>

                <button className="delete-button" onClick={deletePost}>
                    Видалити компонент
                </button>
            </div>
        </div>
    );
}

function App() {
    return (
        <BrowserRouter>
            <Routes>
                <Route path="/" element={<HomePage />} />
                <Route path="/post/:id" element={<PostPage />} />
            </Routes>
        </BrowserRouter>
    );
}

export default App;