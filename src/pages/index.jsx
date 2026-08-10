import Article from "../components/Article"
import Search from "../components/Serach"
import postsData from "../posts.json"
import { useState } from "react"

function HomePage() {
    const [posts, setPosts] = useState(postsData);

    const onSearchChange = (value) => { 
        const filteredPosts = postsData.filter((item) => 
        item.title.includes(value)
    );
        setPosts(filteredPosts);
    }

    return (
        <>
        <h1>Simple Blog</h1>
        <div id="post-column">
        <Search onSearchChange={onSearchChange}/>
            {posts.map(({title, date, tags}, index) => (
                <Article {...{title, date, tags}} key={index} />
            ))}
        </div>
        </>
    );
}

export default HomePage