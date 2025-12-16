import React, { Component } from "react";
import "./App.css";
import johnSnow from "./assets/john-snow.jpg";
 

class App extends Component {
  constructor(props) {
    super(props);
    this.state = {
      person: {
        fullName: "John Snow",
        bio: "Knows nothing but is a true leader beyond the Wall.",
        imgSrc: johnSnow,
        profession: "King in the North",
      },
      shows: false,
      timeSinceMount: 0,
    };
  }

  toggleShow = () => {
    this.setState({ shows: !this.state.shows });
  };

  componentDidMount() {
    this.interval = setInterval(() => {
      this.setState((prevState) => ({
        timeSinceMount: prevState.timeSinceMount + 1,
      }));
    }, 1000);
  }

  componentWillUnmount() {
    clearInterval(this.interval);
  }

  render() {
    const { person, shows, timeSinceMount } = this.state;

    return (
      <div className="app-container">
        <h1>Profile Viewer</h1>

        <button className="toggle-btn" onClick={this.toggleShow}>
          {shows ? "Hide Profile" : "Show Profile"}
        </button>

        {shows && (
          <div className="profile-card">
            <img src={person.imgSrc} alt={person.fullName} />
            <h2>{person.fullName}</h2>
            <h4>{person.profession}</h4>
            <p>{person.bio}</p>
          </div>
        )}

        <p className="timer">
          Time since component mounted: <strong>{timeSinceMount}</strong>{" "}
          seconds
        </p>
      </div>
    );
  }
}

export default App;
