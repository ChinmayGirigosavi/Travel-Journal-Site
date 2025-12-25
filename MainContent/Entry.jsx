export default function Entry(props) {
    return(
        <article className="journal-entry">
            <div className="main-image-container">
                <img className="main-image" src={props.img.src} alt={props.img.alt} />
            </div>
            <div className="info-container">
                <img className="marker-icon" src="/images/marker.png" alt="marker icon"/>
                <span className="country">{props.countryName}</span>
                <a href={props.mapLink}>View on Google Maps</a>
                <h2 className="trip-title">{props.tripDestination}</h2>
                <p className="trip-dates">{props.tripDate}</p>
                <p className="trip-info">{props.tripInfo}</p>
            </div>
        </article>
    )
}