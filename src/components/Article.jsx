function Article() {
    const name = "Zerror";
    const titles = ['mero', 'zero'];
    
    return (
        <>
            <div>
                 My Article, In here!!
            </div>
            <div>{name}</div>
            <div>
                {titles.length((title) => {
                    return (
                        <>
                        <div>{title}</div>
                        <div>{title}</div>
                        </>
                    );
                })}
            </div>
        </>
    )
}

export default Article;