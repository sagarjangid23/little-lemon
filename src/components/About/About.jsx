import marioAndAdrian from '../../assets/mario-and-adrian.jpg';
import chef from '../../assets/chef.jpg';
import './About.css';

function About() {
  return (
    <section className="about container" id="about" aria-labelledby="about-title">
      <div>
        <h2 id="about-title">Our story</h2>
        <p className="about__location">Two brothers, one kitchen in Chicago</p>
        <p>
          Little Lemon is run by Mario and Adrian, two Italian brothers who
          moved to the United States to open a restaurant of their own.
        </p>
        <p>
          Mario builds the menu from family recipes and from Italian, Greek and
          Turkish cooking. Adrian looks after the dining room and makes sure
          every guest feels at home.
        </p>
      </div>
      <div className="about__images">
        <img src={chef} alt="Chef garnishing a salad in the kitchen" width="900" height="700" loading="lazy" />
        <img src={marioAndAdrian} alt="Mario and Adrian talking at the kitchen counter" width="900" height="700" loading="lazy" />
      </div>
    </section>
  );
}

export default About;
