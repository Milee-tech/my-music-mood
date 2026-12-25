// Music recommendations for different moods
// Load saved favourites from browser storage

let favourites = JSON.parse(
    localStorage.getItem("favourites")
) || [];

let currentMood = "";
const songs = {

    Happy: [
        "Happy - Pharrell Williams",
        "Levitating - Dua Lipa",
        "Flowers - Miley Cyrus"
    ],

    Sad: [
        "The Night We Met - Lord Huron",
        "Another Love - Tom Odell",
        "Let Her Go - Passenger"
    ],

    Energetic: [
        "Believer - Imagine Dragons",
        "Unstoppable - Sia",
        "On Top of the World - Imagine Dragons"
    ],

    Calm: [
        "Weightless - Marconi Union",
        "Sunset Lover - Petit Biscuit",
        "Ocean Eyes - Billie Eilish"
    ],

    Romantic: [
        "Perfect - Ed Sheeran",
        "Until I Found You - Stephen Sanchez",
        "Those Eyes - New West"
    ],

    Focused: [
        "Experience - Ludovico Einaudi",
        "Nuvole Bianche - Ludovico Einaudi",
        "River Flows in You - Yiruma"
    ]

};


// Select all mood buttons
const moodButtons = document.querySelectorAll(".mood-container button");

// Select recommendation section
const recommendationBox = document.getElementById("recommendations");


// Add click functionality
moodButtons.forEach(button => {

    button.addEventListener("click", function() {

        // Get selected mood
        const mood = this.textContent.trim().split(" ").slice(1).join(" ");
        currentMood = mood;

        // Get songs for selected mood
        const recommendedSongs = songs[mood];

        // Display recommendations
        recommendationBox.innerHTML = `
    <h2>Music for your ${mood} mood 🎧</h2>

    <ul>
        ${recommendedSongs.map(song => `
            <li>
                <span>${song}</span>

                <a
                    href="https://open.spotify.com/search/${encodeURIComponent(song)}"
                    target="_blank"
                    rel="noopener noreferrer"
                    class="listen-btn">
                    Listen 🎵
                </a>

                <button class="favorite-btn"
                    data-song="${song}">
                    ${favourites.includes(song) ? "❤️ Saved" : "♡ Save"}
                </button>

            </li>
        `).join("")}
    </ul>

    <p>Let the music match your feelings! 💗</p>

    <h3>My Favourite Songs ❤️</h3>

    <ul>
        ${favourites.map(song => `<li>${song}</li>`).join("")}
    </ul>
`;
  
        

    });

});
// Save and remove favourite songs

recommendationBox.addEventListener("click", function(event) {

    if (event.target.classList.contains("favorite-btn")) {

        const song = event.target.dataset.song;

        if (favourites.includes(song)) {

            favourites = favourites.filter(item => item !== song);

        } else {

            favourites.push(song);

        }

        // Save favourites in browser storage

        localStorage.setItem(
            "favourites",
            JSON.stringify(favourites)
        );

        // Refresh recommendations

        const recommendedSongs = songs[currentMood];

        recommendationBox.innerHTML = `
            <h2>Music for your ${currentMood} mood 🎧</h2>

            <ul>
                ${recommendedSongs.map(song => `
                    <li>
                        <span>${song}</span>

                        <a href="https://open.spotify.com/search/${encodeURIComponent(song)}"
                        target="_blank"
                        rel="noopener noreferrer"
                        class="listen-btn">
                        Listen 🎵
                        </a>

                        <button class="favorite-btn"
                        data-song="${song}">
                        ${favourites.includes(song) ? "❤️ Saved" : "♡ Save"}
                        </button>
                    </li>
                `).join("")}
            </ul>

            <p>Let the music match your feelings! 💗</p>

            <h3>My Favourite Songs ❤️</h3>

            <ul>
                ${favourites.map(song => `<li>${song}</li>`).join("")}
            </ul>
        `;
    }

});

const randomButton = document.getElementById("random-song");

randomButton.addEventListener("click", function() {

    // Get all songs from every mood

    const allSongs = Object.values(songs).flat();

    // Select a random song

    const randomIndex = Math.floor(
        Math.random() * allSongs.length
    );

    const selectedSong = allSongs[randomIndex];

    // Display the song

    document.getElementById("random-result").innerHTML = `
        Your surprise song is 🎵

        <br><br>

        ${selectedSong}

        <br><br>

        <a href="https://open.spotify.com/search/${encodeURIComponent(selectedSong)}"
        target="_blank"
        rel="noopener noreferrer">
        Listen on Spotify 💜
        </a>
    `;

});