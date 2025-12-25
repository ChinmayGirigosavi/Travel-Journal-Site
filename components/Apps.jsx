import Header from "../MainContent/Header.jsx"
import Entry from "../MainContent/Entry.jsx"
import Contact from "../MainContent/Contacts.jsx"
import Footer from "../MainContent/Footer.jsx"
import Quotes from "../MainContent/Quotes.jsx"

//to avoid loosing images in build process, import them here
// Cats Images
import Kharu from "../images/cat.png"
import Kitty from "../images/cat1.png"
import Polly from "../images/cat2.png"
import Manya from "../images/cat3.png"
import Laali from "../images/cat4.png"

// Mountains & Places Images - moved to props in Entry component inside img object 

export default function App() {
    return (
        <div className="MainCollection">
            <Header />
            <Entry
                img={{
                    src: "../images/Mount_Jagglish_Horn.jpg",
                    alt: "Mount Jagglish Horn"
                }}
                countryName="SWITZERLAND"
                mapLink="https://maps.app.goo.gl/xiiLarBiLS8tW6FZA" 
                tripDestination="Mount Jagglish Horn"
                tripDate="12 Jan, 2026 - 24 Jan 2026"
                tripInfo="Jägglisch Horn is a 2,290m (7,513 ft) mountain peak 
                    in the Rätikon range of the Swiss Alps, popular for hiking and ski touring, 
                    especially from the Ascharina/St. Antönien area in Graubünden, known for its 
                    scenic routes with significant elevation changes, wildlife sanctuaries, and 
                    connections to broader trail networks like the Prättigauer Höhenweg."
                    />   
            <Entry
                img={{
                    src: "../images/Goa.jpg",
                    alt: "Collage of Goa Trip"
                }}
                countryName="Goa"
                mapLink="https://share.google/TQ6PnzmoTkRinmuqw" 
                tripDestination="Goa"
                tripDate="12 Dec, 2025 - 24 Jan 2026"
                tripInfo="Goa is a state in western India with coastlines stretching along the Arabian Sea.
                        Its long history as a Portuguese colony prior to 1961 is evident in its preserved 
                        17th-century churches and the area’s tropical spice plantations. Goa is also known 
                        for its beaches, ranging from popular stretches at Baga and Palolem to those in 
                        laid-back fishing villages such as Agonda."
                />   
            <Entry
                img={{
                    src: "../images/India.jpg",
                    alt: "Collage of India"
                }}
                countryName="भारत India"
                mapLink="https://share.google/TQ6PnzmoTkRinmuqw" 
                tripDestination="Diwali Celebration Mumbai"
                tripDate="10 Nov 2026"
                tripInfo="Bharat, officially the Republic of India, is a country in South Asia.
                        It is the seventh-largest country by area; the most populous country since 2023;
                        and, since its independence in 1947, the world's most populous democracy."
                />   
            <Contact
                img={Kharu} alt="Kharu the Cat"
                name="Kharu"
                phone="(212) 555-1234"
                email="kharu@catnap.com"
            />
            <Contact 
                img={Kitty} alt="Kitty the Cat"
                name="Kitty"
                phone="(212) 555-5678"
                email="kitty@catnap.com"
            />
            <Contact 
                img={Polly} alt="Polly the Cat"
                name="Polly"
                phone="(212) 555-8765"
                email="polly@catnap.com"
            />
            <Contact 
                img={Manya} alt="Manya the Cat"
                name="Manya"
                phone="(212) 555-4321"
                email="manya@catnap.com"
            />
            <Contact 
                img={Laali} alt="Laali the Cat"
                name="Laali"
                phone="(212) 555-6789"
                email="laali@catnap.com"
            />
            <Quotes
                quote="Earlier this week I read a line that stood out to me, Your goal in life should be to reduce the amount of time it takes you to get out of a bad state.
                The ability to bounce back quickly is a key skill in life.
                My wife once told me, When you're five, you can be mad for a day. When you're ten, you can be mad for an hour. By the time you're thirty, you get ten minutes—and then you have to move on.
                Life is full of moments of frustration and disappointment. Growth and maturity is learning to pull yourself out of a bad state faster."
                author="James Clear"
                upvote={14}
                downvote={5}
                // datatype except strings are passed in curly braces
            />
            <Quotes
                quote="Do not dwell in the past, do not dream of the future, concentrate the mind on the present moment."
                author="Buddha"
                upvote={10}
                downvote={1}
            />
            <Quotes
                quote="The only way to make sense out of change is to plunge into it, move with it, and join the dance."
                author="Alan Watts"
                upvote={12}
                downvote={2}
            />
            <Footer />
        </div>
    )
}



// Notes: Destructuring of props object
const person = {
    name: "Chinmay",
    age: 28,
    degree: "MSc",
    occupation: "Web Developer"
}

const {name, age, degree, occupation} = person;

console.log(name);

// is equivalent to
console.log(person.name);
console.log(person.age);

// parameter name change
const {name: firstName, age: currentAge} = person;

// Destructuring in function parameters
function introduce({name, age, degree, occupation}) {
    console.log(`My name is ${name}. I am ${age} years old. I have done ${degree} and work as a ${occupation}.`);
}

// function without destructuring
function introduce1(props) {
    console.log(`My name is ${props.name}. I am ${props.age} years old. I have done ${props.degree} and work as a ${props.occupation}.`);
}