import logo from "../assets/logo1.jpg";

const Home = () => {
  return (
    <section className="home">
      <div className="home-container">
        <div className="part1">
          <h1>Simple Home Page</h1>
          <p>
            Full stack web development is the practice of working on both the front-end (client-side) and back-end (server-side and database) of a web application.
          </p>
        </div>
        <div className="part2">
          <img src={logo} alt="home" />
        </div>
      </div>
    </section>
  );
};

export default Home;
