import { useState } from "react";

function Search(props) {
    const [search, setSearch] = useState("");

    const onSearchChange = (event) => {
        setSearch(event.target.value);
        props.onSearchChange(event.target.value);
    }
    return (
        <>
            <div>Cari Data: <input type="text" onChange={onSearchChange} /></div>
            <small>Ditemukan {props.totalPost} data dengan kata: {search}</small>
        </>
    )
}

export default Search;