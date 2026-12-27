


function keepWindowOnScreen(windowElement) {

    const announcementBar = document.querySelector(".announcement-bar");

    const minTop = announcementBar.getBoundingClientRect().bottom + 2;

    const maxLeft = Math.max(
        0,
        window.innerWidth - windowElement.offsetWidth
    );

    const maxTop = Math.max(
        minTop,
        window.innerHeight - windowElement.offsetHeight
    );

    const newLeft = Math.min(
        Math.max(windowElement.offsetLeft, 0),
        maxLeft
    );

    const newTop = Math.min(
        Math.max(windowElement.offsetTop, minTop),
        maxTop
    );

    windowElement.style.left = newLeft + "px";
    windowElement.style.top = newTop + "px";
}


/* PLAYLISTS */

const playlists = {

    doors0: {
        title: "doors 0",
        type: "mixtape",
        artwork: "site_images/album_artworks/doors 0 potential final.png",
        releaseDate: "26.12.2026",
        description: "",
        tracks: [
        "site_audio/thorjn_audios/doors 0 FULL MIXTAPE/1_web_of_veins_and_wires.wav",
        "site_audio/thorjn_audios/doors 0 FULL MIXTAPE/2_syzy_rmx.wav",
        "site_audio/thorjn_audios/doors 0 FULL MIXTAPE/3_0_lone.wav",
        "site_audio/thorjn_audios/doors 0 FULL MIXTAPE/4_dseq_rmx.wav", 
        "site_audio/thorjn_audios/doors 0 FULL MIXTAPE/5_rustswan.wav", 
        "site_audio/thorjn_audios/doors 0 FULL MIXTAPE/6_yrs_loop.wav", 
        "site_audio/thorjn_audios/doors 0 FULL MIXTAPE/7_colbalt.wav",
        "site_audio/thorjn_audios/doors 0 FULL MIXTAPE/8_floyd_edit.wav", 
        "site_audio/thorjn_audios/doors 0 FULL MIXTAPE/9_x_change.wav", 
        "site_audio/thorjn_audios/doors 0 FULL MIXTAPE/10_psio_rmx_2.wav", 
        "site_audio/thorjn_audios/doors 0 FULL MIXTAPE/11_lance.wav", 
        "site_audio/thorjn_audios/doors 0 FULL MIXTAPE/12_fadedgray.wav", 
        "site_audio/thorjn_audios/doors 0 FULL MIXTAPE/13_incandescent_redwave.wav",
        "site_audio/thorjn_audios/doors 0 FULL MIXTAPE/14_ommatidia.wav", 
        "site_audio/thorjn_audios/doors 0 FULL MIXTAPE/15_fear_blocker.wav",
        "site_audio/thorjn_audios/doors 0 FULL MIXTAPE/16_coral_jnglmx.wav", 
        "site_audio/thorjn_audios/doors 0 FULL MIXTAPE/17_hurstsonar_nghtcrermx.wav", 
        "site_audio/thorjn_audios/doors 0 FULL MIXTAPE/18_yrs_piano.wav", 
        "site_audio/thorjn_audios/doors 0 FULL MIXTAPE/19_psio_rmx_1.wav", 
        "site_audio/thorjn_audios/doors 0 FULL MIXTAPE/20_chrome_dealer.wav", 
        "site_audio/thorjn_audios/doors 0 FULL MIXTAPE/21_raids_exe.wav"
        ],
        titles: [
            "web_of_veins_and_wires", 
            "syzy_rmx",
            "0_lone",
            "dseq_rmx",
            "rustswan",
            "yrs_loop",
            "colbalt",
            "floyd_edit",
            "x_change",
            "psio_rmx_2",
            "lance",
            "fadedgray",
            "incandescent_redwave",
            "ommatidia",
            "fear_blocker",
            "coral_jnglmx",
            "hurstsonar_nghtcrermx",
            "yrs_piano",
            "psio_rmx_1",
            "chrome_dealer",
            "raids_exe"
        ]
    },

    NothingWorse: {
        title: "Nothing Worse",
        type: "single",
        artwork: "site_images/album_artworks/NOTHING WORSE (cover art final).png",
        releaseDate: "16.10.2026",
        description: "",
        tracks: [
        "site_audio/thorjn_audios/Nothing Worse (Master).wav"
        ],
        titles: [
            "Nothing Worse", 
        ]
    },

    LymeSpyre: {
        title: "Lyme Spyre",
        type: "single",
        artwork: "site_images/album_artworks/Lyme Spyre artwork.png",
        releaseDate: "02.10.2026",
        description: "",
        tracks: [
        "site_audio/thorjn_audios/Lyme Spyre (master).wav"
        ],
        titles: [
            "Lyme Spyre", 
        ]
    },

    AttheMouth: {
        title: "At the Mouth",
        type: "ep",
        artwork: "site_images/album_artworks/At the Mouth Artwork final (square).png",
        releaseDate: "04.09.2026",
        description: "",
        tracks: [
        "site_audio/thorjn_audios/At the Mouth/01_At the Mouth.wav",
        "site_audio/thorjn_audios/At the Mouth/02_Ccreo.wav",
        "site_audio/thorjn_audios/At the Mouth/03_The Outline.wav"
        ],
        titles: [
            "At the Mouth", 
            "Ccreo",
            "The Outline"
        ]
    },

    twothousandandseven: {
        title: "2007 (Extended)",
        type: "mixtape",
        releaseDate: "08.06.2026",
        description: "",
        artwork: "site_images/album_artworks/2007 EP artwork.png",
        tracks: [
        "site_audio/thorjn_audios/2007 (Extended)/01_Organs.wav",
        "site_audio/thorjn_audios/2007 (Extended)/02_Wimpy Nest (final).wav",
        "site_audio/thorjn_audios/2007 (Extended)/03_Auto Not Here (demo).wav",
        "site_audio/thorjn_audios/2007 (Extended)/04_Naus.wav",
        "site_audio/thorjn_audios/2007 (Extended)/05_To You, IK730.wav",
        "site_audio/thorjn_audios/2007 (Extended)/06_Brave Little Boy.wav",
        "site_audio/thorjn_audios/2007 (Extended)/07_ICTAPE (room mix).wav",
        "site_audio/thorjn_audios/2007 (Extended)/08_Swallow The Sun, A Sun Won't Rise Again.wav",
        "site_audio/thorjn_audios/2007 (Extended)/09_2c-Red Green Lattice (demo).wav",
        "site_audio/thorjn_audios/2007 (Extended)/10_2007.wav",
        "site_audio/thorjn_audios/2007 (Extended)/11_one last time, Mutant DreamFear Asia.wav",
        "site_audio/thorjn_audios/2007 (Extended)/12_Ultraview (demo).wav",
        "site_audio/thorjn_audios/2007 (Extended)/13_somewhereloop1.wav",
        "site_audio/thorjn_audios/2007 (Extended)/14_Cloud Primes (Peacher).wav",
        "site_audio/thorjn_audios/2007 (Extended)/15_Beaver Chimer.wav",
        "site_audio/thorjn_audios/2007 (Extended)/16_Swallow The Sun, The Sun Won't Rise Again (original mix).wav",
        "site_audio/thorjn_audios/2007 (Extended)/17_Neck (original mix).wav"

        ],
        titles: [
        "Organs",
        "Wimpy Nest",
        "Auto Not Here (demo)",
        "04_Naus",
        "To You, IK730",
        "Brave Little Boy",
        "ICTAPE (room mix)",
        "Swallow The Sun, A Sun Won't Rise Again",
        "2c-Red Green Lattice (demo)",
        "2007",
        "one last time, Mutant DreamFear Asia",
        "Ultraview (demo)",
        "somewhereloop1",
        "Cloud Primes (Peacher)",
        "Beaver Chimer",
        "Swallow The Sun, The Sun Won't Rise Again (original mix)",
        "Neck (original mix)"
        ]
    },

    Somewhere: {
        title: "Somewhere",
        type: "lp",
        artwork: "site_images/album_artworks/somewhere artwork idea 5 dec 2025.png",
        releaseDate: "20.03.2026",
        description: "",
        tracks: [
        "site_audio/thorjn_audios/Somewhere/Thorjn - Somewhere - 01 Castle Song.wav",
        "site_audio/thorjn_audios/Somewhere/Thorjn - Somewhere - 02 Wish.wav",
        "site_audio/thorjn_audios/Somewhere/Thorjn - Somewhere - 03 The Bloomfish.wav",
        "site_audio/thorjn_audios/Somewhere/Thorjn - Somewhere - 04 Cloud Primes.wav",
        "site_audio/thorjn_audios/Somewhere/Thorjn - Somewhere - 05 Upon The Woods.wav",
        "site_audio/thorjn_audios/Somewhere/Thorjn - Somewhere - 06 Somewhere.wav",
        "site_audio/thorjn_audios/Somewhere/Thorjn - Somewhere - 07 Blood Repeater.wav",
        "site_audio/thorjn_audios/Somewhere/Thorjn - Somewhere - 08 Neck.wav",
        "site_audio/thorjn_audios/Somewhere/Thorjn - Somewhere - 09 Robins [bonus track].wav"
        ],
        titles: [
            "Castle Song", 
            "Wish",
            "The Bloomfish", 
            "Cloud Primes",
            "Upon the Woods", 
            "Somewhere",
            "Blood Repeater",
            "Neck",
            "Robins [bonus]"
        ]
    },

    NOVOPANGAEA: {
        title: "NOVOPANGAEA",
        type: "ep",
        artwork: "site_images/album_artworks/NOVOPANGAEA ARTWORK.png",
        releaseDate: "05.12.2025",
        description: "",
        tracks: [
        "site_audio/thorjn_audios/NOVOPANGAEA/01_NOVOPANGAEA.wav",
        "site_audio/thorjn_audios/NOVOPANGAEA/02_30,000 CHAINS OF WATER.wav",
        "site_audio/thorjn_audios/NOVOPANGAEA/03_MOTHBLATE.wav",
        "site_audio/thorjn_audios/NOVOPANGAEA/04_30,000 PICTURES OF OUR SUN.wav",
        "site_audio/thorjn_audios/NOVOPANGAEA/05_POST ANTHROPIC BASIN.wav",
        "site_audio/thorjn_audios/NOVOPANGAEA/06_NEURALINK COCAINE.wav"
        ],
        titles: [
            "NOVOPANGAEA", 
            "30,000 CHAINS OF WATER",
            "MOTHBLATE", 
            "30,000 PICTURES OF OUR SUN",
            "POST ANTHROPIC BASIN", 
            "NEURALINK COCAINE"
        ]
    },

    TTCW: {
        title: "Through The Crystal Window",
        type: "lp",
        artwork: "site_images/album_artworks/TTCW Main Cover artwork.png",
        releaseDate: "10.10.2025",
        description: "",
        tracks: [
        "site_audio/thorjn_audios/Through the Crystal Window/01_I Snake Rings.wav",
        "site_audio/thorjn_audios/Through the Crystal Window/02_Through the Crystal Window.wav",
        "site_audio/thorjn_audios/Through the Crystal Window/03_Butterfly Suntrails.wav",
        "site_audio/thorjn_audios/Through the Crystal Window/04_Chrysalis.wav",
        "site_audio/thorjn_audios/Through the Crystal Window/05_II Chrysalis, an Egg in Your Hands.wav",
        "site_audio/thorjn_audios/Through the Crystal Window/06_Arael Bow.wav",
        "site_audio/thorjn_audios/Through the Crystal Window/07_Avocet.wav",
        "site_audio/thorjn_audios/Through the Crystal Window/08_Vanilla Corridor.wav",
        "site_audio/thorjn_audios/Through the Crystal Window/09_III Trust.wav",
        "site_audio/thorjn_audios/Through the Crystal Window/10_Embryonic Neon Dream.wav", 
        "site_audio/thorjn_audios/Through the Crystal Window/11_Ohm Field.wav",
        "site_audio/thorjn_audios/Through the Crystal Window/12_Under Angel.wav",
        "site_audio/thorjn_audios/Through the Crystal Window/13_IV Soul Sea, Swallow the Sun.wav",
        "site_audio/thorjn_audios/Through the Crystal Window/14_The Arc Side Pacific.wav",
        "site_audio/thorjn_audios/Through the Crystal Window/15_Infinity Cave.wav"
        ],
        titles: [
            "𖤓 I: Snake Rings", 
            "Through the Crystal Window",
            "Butterfly Suntrails", 
            "Chrysalis",
            "𖤓 II: Chrysalis, an Egg in Your Hands", 
            "Arael Bow",
            "Avocet",
            "Vanilla Corridor", 
            "𖤓 III: Trust",
            "Embryonic Neon Dream",
            "Ohm Field",
            "Under Angel",
            "𖤓 IV: Soul Sea, Swallow the Sun",
            "The Arc Side Pacific",
            "Infinity Cave [bonus]"
        ]
    },

    SilverFilledLungs: {
        title: "Silver Filled Lungs",
        type: "single",
        artwork: "site_images/album_artworks/silver filled lungs artwork 2 01062025.png",
        releaseDate: "01.06.2025",
        description: "",
        tracks: [
            "site_audio/thorjn_audios/Thorjn_Silver Filled Lungs.wav"
        ],
        titles: [
            "Silver Filled Lungs"
        ]
    },

    OxygenCrystal: {
        title: "Oxygen Crystal",
        type: "single",
        artwork: "site_images/album_artworks/Thorjn - Oxygen Crystal artwork.jpg",
        releaseDate: "06.12.2024",
        description: "",
        tracks: [
            "site_audio/thorjn_audios/Thorjn - Oxygen Crystal.wav"
        ],
        titles: [
            "Oxygen Crystal"
        ]
    },

    MountRuby: {
        title: "Mount Ruby",
        type: "single",
        artwork: "site_images/album_artworks/Mount Ruby artwork.jpg",
        releaseDate: "26.07.2024",
        description: "",
        tracks: [
            "site_audio/thorjn_audios/Thorjn - Mount Ruby.wav"
        ],
        titles: [
            "Mount Ruby"
        ]
    },

    FullBodySprain: {
        title: "Full Body Sprain",
        type: "lp",
        artwork: "site_images/album_artworks/Full Body Sprain.png",
        releaseDate: "01.03.2024",
        description: "",
        tracks: [
        "site_audio/thorjn_audios/Full Body Sprain/01_Collision Notes.wav",
        "site_audio/thorjn_audios/Full Body Sprain/02_A Clear White Sky.wav",
        "site_audio/thorjn_audios/Full Body Sprain/03_Steal Progression.wav",
        "site_audio/thorjn_audios/Full Body Sprain/04_Way Elm.wav",
        "site_audio/thorjn_audios/Full Body Sprain/05_Circadian Wonder.wav",
        "site_audio/thorjn_audios/Full Body Sprain/06_Petal.wav",
        "site_audio/thorjn_audios/Full Body Sprain/07_OAE.wav",
        "site_audio/thorjn_audios/Full Body Sprain/08_Vapour.wav",
        "site_audio/thorjn_audios/Full Body Sprain/09_Drag Our Wings.wav",
        "site_audio/thorjn_audios/Full Body Sprain/10_Tail Bite.wav", 
        "site_audio/thorjn_audios/Full Body Sprain/11_Solar Plexus.wav"
        ],
        titles: [
            "Collision Notes", 
            "A Clear .🜁. White Sky",
            "Steal ☾🜍☽ Progression", 
            "Way Elm",
            "Circadian 🝰 Wonder", 
            "ꕥ",
            "∞:🜆.ع ",
            "Vapour", 
            "Drag ꧁our꧂ Wings",
            "Tail Bite",
            "Solar Plexus"
        ]
    },

    WillowTop: {
        title: "Willow Top",
        type: "single",
        artwork: "site_images/album_artworks/willowtop-alt.jpg",
        releaseDate: "26.10.2023",
        description: "",
        tracks: [
            "site_audio/thorjn_audios/Willow Top (Final Master 2).wav"
        ],
        titles: [
            "Willow Top"
        ]
    },

    BlackBird: {
        title: "Black Bird",
        type: "single",
        artwork: "site_images/album_artworks/calling dew art 1.png",
        releaseDate: "31.03.2023",
        description: "",
        tracks: [
            "site_audio/thorjn_audios/Black Bird (Calling Dew) Master 1.wav"
        ],
        titles: [
            "Black Bird"
        ]
    },
    
    TalesOfTheCanaryCage: {
        title: "Tales Of The Canary Cage",
        type: "ep",
        artwork: "site_images/album_artworks/Tales main.png",
        releaseDate: "02.12.2022",
        description: "",
        tracks: [
        "site_audio/thorjn_audios/Tales Of The Canaray Cage/01_Cherry Tree.wav",
        "site_audio/thorjn_audios/Tales Of The Canaray Cage/02_Fruit Birth.wav",
        "site_audio/thorjn_audios/Tales Of The Canaray Cage/03_Tales Of The Canary Cage.wav",
        "site_audio/thorjn_audios/Tales Of The Canaray Cage/04_Grave Of.wav",
        "site_audio/thorjn_audios/Tales Of The Canaray Cage/05_Feathers.wav",
        "site_audio/thorjn_audios/Tales Of The Canaray Cage/06_On The Brink Of Collapse.wav"
        ],
        titles: [
            "Cherry Tree", 
            "Fruit Birth",
            "Tales Of The Canary Cage", 
            "Grave Of",
            "Feathers", 
            "On The Bring Of Collapse"
        ]
    },

    GreenTail: {
        title: "Green Tail",
        type: "single",
        artwork: "site_images/album_artworks/greentail cover.png",
        releaseDate: "10.09.2021",
        description: "",
        tracks: [
            "site_audio/thorjn_audios/Green Tail.wav"
        ],
        titles: [
            "Green Tail"
        ]
    },

    MosssLilypad: {
        title: "Moss's Lilypad",
        type: "single",
        artwork: "site_images/album_artworks/Moss's Lilypad final.png",
        releaseDate: "05.02.2021",
        description: "",
        tracks: [
            "site_audio/thorjn_audios/Thorjn - Moss's Lilypad MASTER.wav"
        ],
        titles: [
            "Moss's Lilypad"
        ]
    },



};

let activePlaylist = "doors0";
let tracks = playlists[activePlaylist].tracks;
let trackTitles = playlists[activePlaylist].titles;
let currentTrack = 0;
let playedTracks = [];

/* AUDIO & DECLARATIONS */

const audio = document.getElementById("audio");

const artworkWindow = document.getElementById("artworkWindow");
const artworkImage = document.getElementById("artworkImage");
const artworkTitle = document.getElementById("artworkTitle");
const artworkTypeBadge = document.getElementById("artworkTypeBadge");
const artworkReleaseDate = document.getElementById("artworkReleaseDate");
const artworkDescription = document.getElementById("artworkDescription");

const shuffleButton = document.getElementById("shuffleButton"); 
const playButton = document.getElementById("playButton"); 
const previousButton = document.getElementById("previousButton"); 
const nextButton = document.getElementById("nextButton");

const playlistTitle = document.getElementById("playlistTitle");
const playlistButton = document.getElementById("playlistButton");
const playlistMenu = document.getElementById("playlistMenu");
const playlistOptions = document.querySelectorAll(".playlist-option");

const trackTitle = document.getElementById("trackTitle");
const trackMenu = document.getElementById("trackMenu");
const playerTrackList = document.getElementById("playerTrackList");

const currentTimeDisplay = document.getElementById("currentTime");
const totalTimeDisplay = document.getElementById("totalTime");

const progressBar = document.getElementById("progressBar");
const progress = document.getElementById("progress");
const playhead = document.getElementById("playhead");

const volumeSlider = document.getElementById("volumeSlider");
const volumeLevel = document.getElementById("volumeLevel");
const volumeHandle = document.getElementById("volumeHandle");
const muteButton = document.getElementById("muteButton");


/* LOAD TRACK */

function loadTrack() {

    audio.src = tracks[currentTrack]
        .replace(
            "site_audio/thorjn_audios/",
            "https://audio.thorjn.com/site_audio/thorjn_audios/"
        )
        .replace(/\.wav$/i, ".mp3");

    trackTitle.textContent = trackTitles[currentTrack];

    updatePlayerTrackList();

    artworkImage.src = playlists[activePlaylist].artwork;
    artworkImage.alt = playlists[activePlaylist].title + " artwork";
    artworkTitle.textContent = playlists[activePlaylist].title;
    updateReleaseTypeBadge(
    artworkTypeBadge,
    playlists[activePlaylist].type
    );
    artworkReleaseDate.textContent = playlists[activePlaylist].releaseDate;
    artworkDescription.textContent = playlists[activePlaylist].description; 

    currentTimeDisplay.textContent = "00:00";
    totalTimeDisplay.textContent = "00:00";

    progress.style.width = "0%";
    playhead.style.left = "0%";

}

loadTrack();

/* PLAYER TRACK LIST */

function updatePlayerTrackList() {

    playerTrackList.innerHTML = "";

    trackTitles.forEach(function(title, index) {

        const trackOption = document.createElement("button");

        trackOption.className = "player-track-option";

        if (index === currentTrack) {
            trackOption.classList.add("active");
        }

        const trackNumber = document.createElement("span");
        trackNumber.className = "player-track-number";
        trackNumber.textContent = String(index + 1).padStart(2, "0");

        const trackName = document.createElement("span");
        trackName.className = "player-track-name";
        trackName.textContent = title;

        trackOption.appendChild(trackNumber);
        trackOption.appendChild(trackName);

        trackOption.addEventListener("click", function(event) {

            event.stopPropagation();

            currentTrack = index;

            loadTrack();

            audio.play();

            playButton.textContent = "❚❚";

        });

        playerTrackList.appendChild(trackOption);

    });

}

/* TRACK MENU */

function updateTrackMenu() {

    trackMenu.innerHTML = "";

    trackTitles.forEach(function(title, index) {

        const trackOption =
            document.createElement("button");

        trackOption.className =
            "track-option";

        trackOption.textContent =
            title;

        trackOption.addEventListener("click", function(event) {

            event.stopPropagation();

            currentTrack = index;

            loadTrack();

            audio.play();

            playButton.textContent = "❚❚";

            trackMenu.classList.remove("open");

        });

        trackMenu.appendChild(
            trackOption
        );

    });

}

updateTrackMenu();


trackMenu.addEventListener("mousedown", function(event) {
    event.stopPropagation();
});


/* PLAY & PAUSE */

playButton.addEventListener("click", function() {

    if (audio.paused) {

        audio.play();

        playButton.textContent = "❚❚";

    } else {

        audio.pause();

        playButton.textContent = "▶";

    }

});


/* NEXT TRACK */

nextButton.addEventListener("click", function() {

    if (shuffleEnabled) {
        playRandomTrack();
        return;
    }

    currentTrack++;

    if (currentTrack >= tracks.length) {
        currentTrack = 0;
    }

    loadTrack();
    audio.play();
    playButton.textContent = "❚❚";
});


/* PREVIOUS TRACK */

previousButton.addEventListener("click", function() {

    currentTrack--;

    if (currentTrack < 0) {
        currentTrack = tracks.length - 1;
    }

    loadTrack();

    audio.play();

    playButton.textContent = "❚❚";

});


/* SHUFFLE */

let shuffleEnabled = false;

shuffleButton.addEventListener("click", function() {

    shuffleEnabled = !shuffleEnabled;

    if (shuffleEnabled) {
        shuffleButton.style.background = "#333";
        playedTracks = [currentTrack];
        playRandomTrack();
    } else {
        shuffleButton.style.background = "transparent";
        playedTracks = [];
    }
});

/* SHUFFLE NEXT TRACK */

function playRandomTrack() {

    if (playedTracks.length >= tracks.length) {
        playedTracks = [];
    }

    let availableTracks = [];

    for (let i = 0; i < tracks.length; i++) {
        if (!playedTracks.includes(i)) {
            availableTracks.push(i);
        }
    }

    const randomIndex = Math.floor(Math.random() * availableTracks.length);
    currentTrack = availableTracks[randomIndex];
    playedTracks.push(currentTrack);

    loadTrack();
    audio.play();
    playButton.textContent = "❚❚";
}

/* AUTOPLAY */

audio.addEventListener("ended", function() {

    if (shuffleEnabled) {
        playRandomTrack();
    } else {
        currentTrack++;

        if (currentTrack >= tracks.length) {
            currentTrack = 0;
        }

        loadTrack();
        audio.play();
    }
});

/* PLAYLIST MENU */


playlistButton.addEventListener("click", function(event) {
    event.stopPropagation();

    playlistMenu.classList.toggle("open");

    
    trackMenu.classList.remove("open");
});



playlistOptions.forEach(function(option) {

    option.addEventListener("mouseenter", function() {

        if (playlistMenu.classList.contains("open")) {

            const hoveredPlaylist = option.dataset.playlist;

            trackMenu.innerHTML = "";

            playlists[hoveredPlaylist].titles.forEach(function(title, index) {

                const trackOption = document.createElement("button");

                trackOption.className = "track-option";
                trackOption.textContent = title;

                trackOption.addEventListener("click", function(event) {

                    event.stopPropagation();

                    activePlaylist = hoveredPlaylist;
                    tracks = playlists[activePlaylist].tracks;
                    trackTitles = playlists[activePlaylist].titles;

                    currentTrack = index;
                    playedTracks = [];

                    playlistTitle.textContent = playlists[activePlaylist].title;

                    loadTrack();

                    audio.play();

                    playButton.textContent = "❚❚";

                    playlistMenu.classList.remove("open");
                    trackMenu.classList.remove("open");

                });

                trackMenu.appendChild(trackOption);

            });

            trackMenu.classList.add("open");

        }

    });


    option.addEventListener("click", function(event) {

        event.stopPropagation();

        const selectedPlaylist = option.dataset.playlist;

        if (selectedPlaylist !== activePlaylist) {

            activePlaylist = selectedPlaylist;
            tracks = playlists[activePlaylist].tracks;
            trackTitles = playlists[activePlaylist].titles;

            currentTrack = 0;
            playedTracks = [];

            playlistTitle.textContent = playlists[activePlaylist].title;

            loadTrack();

            updateTrackMenu();

            playButton.textContent = "▶";

        }

        playlistMenu.classList.remove("open");
        trackMenu.classList.add("open");

    });

});



const menuDock = document.querySelector(".menu-dock");

menuDock.addEventListener("mouseleave", function() {
    trackMenu.classList.remove("open");
});



trackMenu.addEventListener("mousedown", function(event) {
    event.stopPropagation();
});



document.addEventListener("click", function() {

    playlistMenu.classList.remove("open");
    trackMenu.classList.remove("open");

});

function updateReleaseTypeBadge(element, type) {

    if (!element) return;

    const labels = {
        single: "s",
        ep: "ep",
        lp: "lp",
        mixtape: "mx"
    };

    element.textContent = labels[type] || "";
    element.className = "release-type-badge";

    if (labels[type]) {
        element.classList.add(`release-type-${type}`);
    }
}

playlistOptions.forEach(option => {
    const badge = option.querySelector(".release-type-badge");
    const playlist = playlists[option.dataset.playlist];

    if (badge && playlist) {
        updateReleaseTypeBadge(badge, playlist.type);
    }
});

/* PLAYLIST TYPE FILTERS */

const filterButtons = document.querySelectorAll(".filter-type");

function updatePlaylistFilters() {

    filterButtons.forEach(button => {

        const type = button.dataset.filter;
        const isActive = button.classList.contains("active");

        button.setAttribute("aria-pressed", isActive);

        playlistOptions.forEach(option => {

            const playlist = playlists[option.dataset.playlist];

            if (!playlist) return;

            if (playlist.type === type) {
                option.hidden = !isActive;
            }

        });

    });

}


filterButtons.forEach(button => {

    button.addEventListener("click", function(event) {

        event.stopPropagation();

        button.classList.toggle("active");

        updatePlaylistFilters();

    });

});

updatePlaylistFilters();

/* FORMAT TIME */

function formatTime(seconds) {

    if (isNaN(seconds)) {
        return "00:00";
    }

    let minutes = Math.floor(seconds / 60);

    let remainingSeconds = Math.floor(seconds % 60);

    if (remainingSeconds < 10) {
        remainingSeconds = "0" + remainingSeconds;
    }

    if (minutes < 10) {
        minutes = "0" + minutes;
    }

    return minutes + ":" + remainingSeconds;

}


/* LOAD TOTAL TIME */

audio.addEventListener("loadedmetadata", function() {

    totalTimeDisplay.textContent = formatTime(audio.duration);

});


/* UPDATE CURRENT TIME */

audio.addEventListener("timeupdate", function() {

    const current = audio.currentTime;
    const duration = audio.duration;

    currentTimeDisplay.textContent = formatTime(current);

    if (!isNaN(duration) && duration > 0) {

        const percentage = (current / duration) * 100;

        progress.style.width = percentage + "%";

        playhead.style.left = percentage + "%";

    }

});


/* SEEK */

progressBar.addEventListener("click", function(event) {

    const rect = progressBar.getBoundingClientRect();

    const clickPosition = event.clientX - rect.left;

    const percentage = clickPosition / rect.width;

    audio.currentTime = percentage * audio.duration;

});

/* VOLUME */

audio.volume = 0.75;


/* UPDATE VOLUME DISPLAY */

function updateVolumeDisplay() {

    const percentage = audio.volume * 100;

    volumeLevel.style.height = percentage + "%";

    volumeHandle.style.bottom = percentage + "%";

}


/* SET VOLUME FROM MOUSE */

function setVolumeFromMouse(event) {

    const rect = volumeSlider.getBoundingClientRect();

    const clickPosition = rect.bottom - event.clientY;

    let percentage = clickPosition / rect.height;

    percentage = Math.max(0, Math.min(1, percentage));

    audio.volume = percentage;

    if (percentage > 0) {

        audio.muted = false;

        muteButton.textContent = "🔊";

    }

    updateVolumeDisplay();

}


/* CLICK VOLUME SLIDER */

volumeSlider.addEventListener("click", function(event) {

    setVolumeFromMouse(event);

});


/* DRAG VOLUME SLIDER */

let isVolumeDragging = false;

volumeSlider.addEventListener("mousedown", function(event) {

    isVolumeDragging = true;

    setVolumeFromMouse(event);

});

document.addEventListener("mousemove", function(event) {

    if (!isVolumeDragging) return;

    setVolumeFromMouse(event);

});

document.addEventListener("mouseup", function() {

    isVolumeDragging = false;

});

/* MUTE */

muteButton.addEventListener("click", function() {

    audio.muted = !audio.muted;

    if (audio.muted) {

        muteButton.textContent = "🔇";

    } else {

        muteButton.textContent = "🔊";

    }

});

updateVolumeDisplay();

/* RESIZING */

const isMobile = window.matchMedia("(max-width: 768px)").matches;

const player = document.getElementById("audioPlayer");
const dragHandle = document.getElementById("dragHandle");
const resizeHandle = document.getElementById("resizeHandle");

let isResizing = false;
let resizeStartX = 0;
let resizeStartY = 0;
let startWidth = 0;
let startHeight = 0;

resizeHandle.addEventListener("mousedown", function(event) {
    if (isMobile) return;

    event.preventDefault();
    event.stopPropagation();

    isResizing = true;
    resizeStartX = event.clientX;
    resizeStartY = event.clientY;
    startWidth = player.offsetWidth;
    startHeight = player.offsetHeight;
});

document.addEventListener("mousemove", function(event) {
    if (!isResizing) return;

    const newWidth = Math.max(420, startWidth + (event.clientX - resizeStartX));
    const newHeight = Math.max(280, startHeight + (event.clientY - resizeStartY));

    player.style.width = newWidth + "px";
    player.style.height = newHeight + "px";
});

document.addEventListener("mouseup", function() {
    isResizing = false;
});

/* INITIAL PLAYER POSITION */

if (!isMobile) {

    player.style.left = (window.innerWidth - player.offsetWidth) / 2 + "px";
    player.style.top = (window.innerHeight - player.offsetHeight) / 2 + "px";

}

/* DRAGGING */

let isDragging = false;

let offsetX = 0;
let offsetY = 0;

dragHandle.addEventListener("mousedown", function(event) {
    if (isMobile) return;

    isDragging = true;

    const rect = player.getBoundingClientRect();

    offsetX = event.clientX - rect.left;
    offsetY = event.clientY - rect.top;

});

document.addEventListener("mousemove", function(event) {

    if (!isDragging) return;

    player.style.left = (event.clientX - offsetX) + "px";
    player.style.top = (event.clientY - offsetY) + "px";

    keepWindowOnScreen(audioPlayer);

});

document.addEventListener("mouseup", function() {

    isDragging = false;

});

/* ARTWORK WINDOW POSITION */

const artworkDragHandle =
    document.getElementById("artworkDragHandle");

const artworkResizeHandle =
    document.getElementById("artworkResizeHandle");

if (!isMobile) {

    artworkWindow.style.left =
        (player.offsetLeft - artworkWindow.offsetWidth - 15) + "px";

    artworkWindow.style.top =
        player.offsetTop + "px";

}


/* ARTWORK WINDOW DRAGGING */

let isArtworkDragging = false;

let artworkOffsetX = 0;
let artworkOffsetY = 0;


artworkDragHandle.addEventListener("mousedown", function(event) {
    if (isMobile) return;

    isArtworkDragging = true;

    const rect = artworkWindow.getBoundingClientRect();

    artworkOffsetX = event.clientX - rect.left;
    artworkOffsetY = event.clientY - rect.top;

});


document.addEventListener("mousemove", function(event) {

    if (!isArtworkDragging) return;

    artworkWindow.style.left =
        (event.clientX - artworkOffsetX) + "px";

    artworkWindow.style.top =
        (event.clientY - artworkOffsetY) + "px";

    keepWindowOnScreen(artworkWindow);

});


document.addEventListener("mouseup", function() {

    isArtworkDragging = false;

});


/* ARTWORK WINDOW RESIZING */

let isArtworkResizing = false;

let artworkResizeStartX = 0;
let artworkResizeStartY = 0;

let artworkStartWidth = 0;
let artworkStartHeight = 0;


artworkResizeHandle.addEventListener("mousedown", function(event) {
    if (isMobile) return;

    event.preventDefault();
    event.stopPropagation();

    isArtworkResizing = true;

    artworkResizeStartX = event.clientX;
    artworkResizeStartY = event.clientY;

    artworkStartWidth = artworkWindow.offsetWidth;
    artworkStartHeight = artworkWindow.offsetHeight;

});


document.addEventListener("mousemove", function(event) {

    if (!isArtworkResizing) return;

    const newWidth = Math.max(
        200,
        artworkStartWidth + (event.clientX - artworkResizeStartX)
    );

    const newHeight = Math.max(
        200,
        artworkStartHeight + (event.clientY - artworkResizeStartY)
    );

    artworkWindow.style.width = newWidth + "px";
    artworkWindow.style.height = newHeight + "px";

});


document.addEventListener("mouseup", function() {

    isArtworkResizing = false;

});

/* VIDEO WINDOW */

const videoWindow = document.getElementById("videoWindow");
const videoDragHandle = document.getElementById("videoDragHandle");
const videoResizeHandle = document.getElementById("videoResizeHandle");
const videoWindowTitle = document.getElementById("videoWindowTitle");

const youtubeVideoId = "FRVYjUcONeQ";

let youtubePlayer;


/* LOAD YOUTUBE IFRAME API */

window.onYouTubeIframeAPIReady = function() {

    youtubePlayer = new YT.Player("youtubePlayer", {
        videoId: youtubeVideoId,

        playerVars: {
            playsinline: 1,
            rel: 0
        },

        events: {
            onReady: function(event) {

                const videoTitle = event.target.getVideoData().title;

                if (videoTitle) {
                    videoWindowTitle.textContent =
                        "Featured Video: " + videoTitle;
                } else {
                    videoWindowTitle.textContent =
                        "Featured Video";
                }

            }
        }
    });

};

const youtubeScript = document.createElement("script");

youtubeScript.src = "https://www.youtube.com/iframe_api";

document.head.appendChild(youtubeScript);


/* INITIAL VIDEO WINDOW POSITION */

if (!isMobile) {

    videoWindow.style.left =
        (player.offsetLeft + player.offsetWidth + 15) + "px";

    videoWindow.style.top = player.offsetTop + "px";
    keepWindowOnScreen(videoWindow);

}


/* VIDEO WINDOW DRAGGING */

let isVideoDragging = false;

let videoOffsetX = 0;
let videoOffsetY = 0;

videoDragHandle.addEventListener("mousedown", function(event) {

    if (isMobile) return;

    isVideoDragging = true;

    const rect = videoWindow.getBoundingClientRect();

    videoOffsetX = event.clientX - rect.left;
    videoOffsetY = event.clientY - rect.top;

});

document.addEventListener("mousemove", function(event) {

    if (!isVideoDragging) return;

    videoWindow.style.left =
        (event.clientX - videoOffsetX) + "px";

    videoWindow.style.top =
        (event.clientY - videoOffsetY) + "px";

    keepWindowOnScreen(videoWindow);

});

document.addEventListener("mouseup", function() {

    isVideoDragging = false;

});


/* VIDEO WINDOW RESIZING */

let isVideoResizing = false;

let videoResizeStartX = 0;
let videoResizeStartY = 0;

let videoStartWidth = 0;
let videoStartHeight = 0;


videoResizeHandle.addEventListener("pointerdown", function(event) {

    if (isMobile) return;

    event.preventDefault();
    event.stopPropagation();

    isVideoResizing = true;

    videoResizeHandle.setPointerCapture(event.pointerId);

    videoResizeStartX = event.clientX;
    videoResizeStartY = event.clientY;

    videoStartWidth = videoWindow.offsetWidth;
    videoStartHeight = videoWindow.offsetHeight;

});


videoResizeHandle.addEventListener("pointermove", function(event) {

    if (!isVideoResizing) return;

    const newWidth = Math.max(
        220,
        videoStartWidth + (event.clientX - videoResizeStartX)
    );

    const newHeight = Math.max(
        160,
        videoStartHeight + (event.clientY - videoResizeStartY)
    );

    videoWindow.style.width = newWidth + "px";
    videoWindow.style.height = newHeight + "px";

});


videoResizeHandle.addEventListener("pointerup", function() {

    isVideoResizing = false;

});


videoResizeHandle.addEventListener("pointercancel", function() {

    isVideoResizing = false;

});

/* WINDOW OPEN / CLOSE MENU */

const windowMenuButton = document.getElementById("windowMenuButton");
const windowMenu = document.getElementById("windowMenu");

const windowMenuOptions = document.querySelectorAll(".window-menu-option");
const windowCloseButtons = document.querySelectorAll(".window-close-button");


/* OPEN MENU TOGGLE */

windowMenuButton.addEventListener("click", function(event) {

    event.stopPropagation();

    windowMenu.classList.toggle("open");

});


/* OPEN WINDOWS */

windowMenuOptions.forEach(function(option) {

    option.addEventListener("click", function(event) {

        event.stopPropagation();

        const windowId = option.dataset.window;
        const targetWindow = document.getElementById(windowId);

        if (!targetWindow) return;

        targetWindow.classList.remove("window-closed");

        windowMenu.classList.remove("open");

    });

});


/* CLOSE WINDOWS */

windowCloseButtons.forEach(function(button) {

    button.addEventListener("click", function(event) {

        event.preventDefault();
        event.stopPropagation();

        const windowId = button.dataset.closeWindow;
        const targetWindow = document.getElementById(windowId);

        if (!targetWindow) return;

        targetWindow.classList.add("window-closed");

    });

});


/* CLOSE OPEN MENU WHEN CLICKING OUTSIDE */

document.addEventListener("click", function(event) {

    if (!event.target.closest(".window-menu-wrap")) {
        windowMenu.classList.remove("open");
    }

});

const siteHeader = document.querySelector(".site-header");
const announcementBar = document.querySelector(".announcement-bar");

function positionAnnouncementBar() {

    const headerHeight = siteHeader.getBoundingClientRect().height;

    announcementBar.style.top = headerHeight + "px";

    announcementBar.classList.add("is-positioned");

}

function updateWindowBoundaries() {

    if (isMobile) return;

    keepWindowOnScreen(player);
    keepWindowOnScreen(artworkWindow);
    keepWindowOnScreen(videoWindow);

}

const logoImages = siteHeader.querySelectorAll("img");

Promise.all(
    Array.from(logoImages).map(img => {
        if (img.complete) return Promise.resolve();

        return new Promise(resolve => {
            img.addEventListener("load", resolve, { once: true });
            img.addEventListener("error", resolve, { once: true });
        });
    })
).then(positionAnnouncementBar);

const headerObserver = new ResizeObserver(positionAnnouncementBar);

headerObserver.observe(siteHeader);

window.addEventListener("resize", function() {

    positionAnnouncementBar();
    updateWindowBoundaries();

});
