import Posts from "../posts.json"
import {useState} from "react"
import Article from "../components/Article"

function HomePage() {
    const [search, setSearch] = useState("");

    const changeSearch = (event) => {
        setSearch(event.target.value);
    };

    return (
        <>
        <h1>Simple Blog</h1>
        <div id="post-column">
        <div>Cari Data: <input type="text" onChange={changeSearch} /></div>
        <small>Ditemukan 0 data dengan kata: {search}</small>

            {Posts.map(({title, date, tags}, index) => (
                <Article {...{title, date, tags}} key={index} />
            ))}
        </div>
        </>
    );
}

export default HomePage