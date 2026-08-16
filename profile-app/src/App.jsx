import { Component } from "react";

class App extends Component {
  constructor(props) {
    super(props);

    this.state = {
      person: {
        fullName: "Kylian Mbappé",
        bio: "French professional football player who plays as a forward.",
        imgSrc:
          "https://commons.wikimedia.org/wiki/Special:Redirect/file/Kylian_Mbappe_France_v_Senegal_16_June_2026-391.jpg",
        profession: "Professional Football Player",
      },
      shows: false,
      time: 0,
    };
  }

  componentDidMount() {
    this.interval = setInterval(() => {
      this.setState({
        time: this.state.time + 1,
      });
    }, 1000);
  }

  componentWillUnmount() {
    clearInterval(this.interval);
  }

  toggleProfile = () => {
    this.setState({
      shows: !this.state.shows,
    });
  };

  render() {
    const { person, shows, time } = this.state;

    return (
      <div className="min-h-screen bg-gray-100 flex flex-col items-center justify-center p-6">
        <h1 className="text-4xl font-bold text-gray-800 mb-8">
          Player Profile
        </h1>

        <button
          onClick={this.toggleProfile}
          className="bg-black text-white px-6 py-3 rounded-lg hover:bg-gray-800 transition mb-8"
        >
          {shows ? "Hide Profile" : "Show Profile"}
        </button>

        {shows && (
          <div className="bg-white rounded-2xl shadow-xl overflow-hidden w-full max-w-sm">
            <img
              src={person.imgSrc}
              alt={person.fullName}
              className="w-full h-80 object-cover"
            />

            <div className="p-6 text-center">
              <h2 className="text-2xl font-bold text-gray-800">
                {person.fullName}
              </h2>

              <p className="text-blue-600 font-semibold mt-2">
                {person.profession}
              </p>

              <p className="text-gray-600 mt-4">{person.bio}</p>
            </div>
          </div>
        )}

        <p className="mt-8 text-gray-700">
          Component mounted for: <span className="font-bold">{time}</span>{" "}
          seconds
        </p>
      </div>
    );
  }
}

export default App;
