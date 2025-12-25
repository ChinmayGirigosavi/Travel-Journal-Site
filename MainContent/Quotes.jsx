export default function Quotes(props) {
    return (
        <div className="quote-card">    
            <p className="the-quote">{props.quote}</p>
            <p className="the-quote-by">{props.author}</p>
            <section className="votes">
                <button className="upvote-button">👆 Vote: {props.upvote}</button>
                <button className="downvote-button">👇 Vote: {props.downvote}</button>
            </section>
        </ div>
    )
}