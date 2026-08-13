import Article from "../components/Article"
import Search from "../components/Serach"
import postsData from "../posts.json"
import { useState, useEffect } from "react"

function HomePage() {
    const [posts, setPosts] = useState(postsData);
    const [externalPosts, setExternalPosts] = useState([]);
    const [totalPost, setTotalPost] = useState(0);

    const onSearchChange = (value) => { 
        const filteredPosts = postsData.filter((item) => 
        item.title.includes(value)
    );
        setPosts(filteredPosts);
        setTotalPost(filteredPosts.length);
    }

    useEffect(() => {
        fetch('https://jsonplaceholder.typicode.com/posts/')
        .then((response) => response.json())
        .then((json) => setExternalPosts(json))
    });

    return (
        <>
        <h1>Simple Blog</h1>
        <div id="post-column">
        <Search onSearchChange={onSearchChange} totalPost={totalPost} />
            {posts.map((props, index) => (
                <Article {...props} key={index} />
            ))}
        </div>

        <div id="post-column">
            <h2>External Post</h2>
            {externalPosts.map((item, index) => (
                <div key={index}>- {item.title}</div>
            ))}
        </div>
        </>
    );
}

export default HomePage