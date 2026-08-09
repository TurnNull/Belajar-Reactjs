import Posts from "../posts.json"
import Article from "../components/Article"

function HomePage() {
    return (
        <>
        <h1>Simple Blog</h1>
        <div id="post-column">
            {Posts.map((blog) => {
                return (
                <Article title={blog.title} date={blog.date} tags={blog.tags} />
                )
            })}
        </div>
        </>
    );
}

export default HomePage