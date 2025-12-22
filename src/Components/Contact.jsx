import logo from "../assets/logo1.jpg";

const Contact = () => {
  return (
    <section className="h3">
      <div className="h3-part1">
        <form>
          <h1>CONTACT</h1>

          <div className="field">
            <label>Name :</label>
            <input type="text" />
          </div>

          <div className="field">
            <label>Email :</label>
            <input type="email" />
          </div>

          <div className="field">
            <label>Phone :</label>
            <input type="text" />
          </div>

          <button type="submit">Submit</button>
        </form>
      </div>
      <div className="h3-part2">
        <img src={logo} alt="contact" />
      </div>
      
    </section>
  );
};

export default Contact;
