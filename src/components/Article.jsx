const StatusArticle = () => {
    return <span>-- Baru!!</span>;
};

function Article(props) {
    return (
        <>
            <div id="column">
                <h3>Title: {props.title}{" "}{props.isNew && <StatusArticle/>}</h3>
                <div>
                    <small>
                        Date: {props.date} Tags: {props.tags.join(", ")}
                    </small>
                </div>
            </div>
            <br />
        </>
    )
}

export default Article;