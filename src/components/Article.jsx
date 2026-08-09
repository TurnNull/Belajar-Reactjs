function Article(props) {
    return (
        <>
            <div>
                 My Article, In here!!
            </div>
            <div>{props.name}</div>
            <div>
                {props.titles.map((title) => {
                    return <div>{title}</div>;
                })}
            </div>
        </>
    )
}

export default Article;