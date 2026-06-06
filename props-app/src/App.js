import React from "react";

class App extends React.Component {

  state = {
    Person: {
    fullName: "Billie Eilish",
    bio: "Musician, known for her unique style and Grammy-winning music",
    imgSrc:"https://c.sop.saavncdn.com/Billie-Eilish-LOVE-U-Billie-Eilish-Another-Stupid-Song-English-2020-500x500.jpg",
    profession: "Singer & Songwriter"
    
    },
    show: false,
    time: 0
  };

  componentDidMount() {
    this.interval = setInterval(() => {
      this.setState({ time: this.state.time + 1 });
    }, 1000);
  }

  componentWillUnmount() {
    clearInterval(this.interval);
  }

  toggleShow = () => {
    this.setState({ show: !this.state.show });
  };

  render() {
    return (
      <div style={{ textAlign: "center", marginTop: "50px" }}>

        <button onClick={this.toggleShow}>
          {this.state.show ? "Hide Profile" : "Show Profile"}
        </button>

        <h3>Time since mounted: {this.state.time} seconds</h3>

        {this.state.show && (
          <div>
            <img src={this.state.Person.imgSrc} alt="profile" />
            <h2>{this.state.Person.fullName}</h2>
            <p>{this.state.Person.bio}</p>
            <p>{this.state.Person.profession}</p>
          </div>
        )}

      </div>
    );
  }
}

export default App;