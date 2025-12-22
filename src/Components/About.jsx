import logo from "../assets/logo1.jpg";

const About = () => {
  return (
    <section className="about">
      <div className="ab-part1">
        <img src={logo} alt="about" />
      </div>
      <div className="ab-part2">
        <h1>About Us</h1>
        <p>Miyamoto Musashi life rules, primarily from his Dokkodo (The Way of Walking Alone) text, emphasize self-discipline, detachment, and constant self-improvement, focusing on accepting life as it is, avoiding desires, focusing on the present, mastering skills without attachment, and upholding honor above the body, all to live a focused, authentic warriors path.</p>
      </div>
    </section>
  );
};

export default About;
