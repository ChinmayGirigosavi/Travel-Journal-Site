export default function Contacts(props) {

    return(
        <article className="contact-card">
            <section className="contact-img-container">
                <img src={props.img} alt={props.alt} />
            </section>
            <section className="contact-info-container">
                <h3>{props.name}</h3>
                <div className="contact-info">
                    <img src={"./images/phone-icon.png"} />
                    <p>{props.phone}</p>
                </div>
                <div className="contact-info">
                    <img src="./images/mail-icon.png" />
                    <p>{props.email}</p>
                </div>
            </section>
        </article>
    )
}   