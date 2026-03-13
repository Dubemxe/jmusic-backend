const express = require("express");
const fetch = require("node-fetch");
const cors = require("cors");

const app = express();

app.use(cors());

let accessToken = null;
let tokenExpiration = 0;

async function getSpotifyToken() {

  if (!accessToken || Date.now() > tokenExpiration) {

    const response = await fetch("https://accounts.spotify.com/api/token", {
      method: "POST",
      headers: {
        "Content-Type": "application/x-www-form-urlencoded",
        "Authorization":
          "Basic " +
          Buffer.from(
            process.env.SPOTIFY_CLIENT_ID +
            ":" +
            process.env.SPOTIFY_CLIENT_SECRET
          ).toString("base64")
      },
      body: "grant_type=client_credentials"
    });

    const data = await response.json();

    accessToken = data.access_token;

    tokenExpiration = Date.now() + data.expires_in * 1000;
  }

  return accessToken;
}

app.get("/spotify-token", async (req, res) => {

  const token = await getSpotifyToken();

  res.json({ token });

});

const PORT = process.env.PORT || 3000;

app.listen(PORT, () => {
  console.log("Server running on port", PORT);
});
