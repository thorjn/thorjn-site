/* ANNOUNCEMENT BAR */

const siteHeader = document.querySelector(".site-header");
const announcementBar = document.querySelector(".announcement-bar");

function positionAnnouncementBar() {

    if (!siteHeader || !announcementBar) return;

    const headerHeight = siteHeader.getBoundingClientRect().height;

    announcementBar.style.top = headerHeight + "px";

    announcementBar.classList.add("is-positioned");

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

window.addEventListener("resize", positionAnnouncementBar);


/* ABOUT IMAGE SLIDESHOW */

const aboutImageContainer = document.querySelector(".about-image");

if (aboutImageContainer) {

    const aboutImages = aboutImageContainer.querySelectorAll("img");

    let currentImage = 0;

    aboutImageContainer.addEventListener("click", () => {

        aboutImages[currentImage].classList.remove("active");

        currentImage = (currentImage + 1) % aboutImages.length;

        aboutImages[currentImage].classList.add("active");

    });

}


/* RELEASE PLAYLISTS */

const releasePlaylists = {

    doors0: {
    tracks: [
        "1_web_of_veins_and_wires.wav",
        "2_syzy_rmx.wav",
        "3_0_lone.wav",
        "4_dseq_rmx.wav",
        "5_rustswan.wav",
        "6_yrs_loop.wav",
        "7_colbalt.wav",
        "8_floyd_edit.wav",
        "9_x_change.wav",
        "10_psio_rmx_2.wav",
        "11_lance.wav",
        "12_fadedgray.wav",
        "13_incandescent_redwave.wav",
        "14_ommatidia.wav",
        "15_fear_blocker.wav",
        "16_coral_jnglmx.wav",
        "17_hurstsonar_nghtcrermx.wav",
        "18_yrs_piano.wav",
        "19_psio_rmx_1.wav",
        "20_chrome_dealer.wav",
        "21_raids_exe.wav"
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
    ],
    folder: "doors 0 FULL MIXTAPE"
},

AttheMouth: {
        tracks: [
            "01_At the Mouth.wav",
            "02_Ccreo.wav",
            "03_The Outline.wav"
        ],
        titles: [
            "At the Mouth",
            "Ccreo",
            "The Outline"
        ],
        folder: "At the Mouth"
    },

    twothousandandseven: {
        tracks: [
            "01_Organs.wav",
            "02_Wimpy Nest (final).wav",
            "03_Auto Not Here (demo).wav",
            "04_Naus.wav",
            "05_To You, IK730.wav",
            "06_Brave Little Boy.wav",
            "07_ICTAPE (room mix).wav",
            "08_Swallow The Sun, A Sun Won't Rise Again.wav",
            "09_2c-Red Green Lattice (demo).wav",
            "10_2007.wav",
            "11_one last time, Mutant DreamFear Asia.wav",
            "12_Ultraview (demo).wav",
            "13_somewhereloop1.wav",
            "14_Cloud Primes (Peacher).wav",
            "15_Beaver Chimer.wav",
            "16_Swallow The Sun, The Sun Won't Rise Again (original mix).wav",
            "17_Neck (original mix).wav"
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
        ],
        folder: "2007 (Extended)"
    },

    Somewhere: {
        tracks: [
            "Thorjn - Somewhere - 01 Castle Song.wav",
            "Thorjn - Somewhere - 02 Wish.wav",
            "Thorjn - Somewhere - 03 The Bloomfish.wav",
            "Thorjn - Somewhere - 04 Cloud Primes.wav",
            "Thorjn - Somewhere - 05 Upon The Woods.wav",
            "Thorjn - Somewhere - 06 Somewhere.wav",
            "Thorjn - Somewhere - 07 Blood Repeater.wav",
            "Thorjn - Somewhere - 08 Neck.wav",
            "Thorjn - Somewhere - 09 Robins [bonus track].wav"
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
        ],
        folder: "Somewhere"
    },

    NOVOPANGAEA: {
        tracks: [
            "01_NOVOPANGAEA.wav",
            "02_30,000 CHAINS OF WATER.wav",
            "03_MOTHBLATE.wav",
            "04_30,000 PICTURES OF OUR SUN.wav",
            "05_POST ANTHROPIC BASIN.wav",
            "06_NEURALINK COCAINE.wav"
        ],
        titles: [
            "NOVOPANGAEA",
            "30,000 CHAINS OF WATER",
            "MOTHBLATE",
            "30,000 PICTURES OF OUR SUN",
            "POST ANTHROPIC BASIN",
            "NEURALINK COCAINE"
        ],
        folder: "NOVOPANGAEA"
    },

    TTCW: {
        tracks: [
            "01_I Snake Rings.wav",
            "02_Through the Crystal Window.wav",
            "03_Butterfly Suntrails.wav",
            "04_Chrysalis.wav",
            "05_II Chrysalis, an Egg in Your Hands.wav",
            "06_Arael Bow.wav",
            "07_Avocet.wav",
            "08_Vanilla Corridor.wav",
            "09_III Trust.wav",
            "10_Embryonic Neon Dream.wav",
            "11_Ohm Field.wav",
            "12_Under Angel.wav",
            "13_IV Soul Sea, Swallow the Sun.wav",
            "14_The Arc Side Pacific.wav",
            "15_Infinity Cave.wav"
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
        ],
        folder: "Through the Crystal Window"
    },

    FullBodySprain: {
        tracks: [
            "01_Collision Notes.wav",
            "02_A Clear White Sky.wav",
            "03_Steal Progression.wav",
            "04_Way Elm.wav",
            "05_Circadian Wonder.wav",
            "06_Petal.wav",
            "07_OAE.wav",
            "08_Vapour.wav",
            "09_Drag Our Wings.wav",
            "10_Tail Bite.wav",
            "11_Solar Plexus.wav"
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
        ],
        folder: "Full Body Sprain"
    },

    TalesOfTheCanaryCage: {
        tracks: [
            "01_Cherry Tree.wav",
            "02_Fruit Birth.wav",
            "03_Tales Of The Canary Cage.wav",
            "04_Grave Of.wav",
            "05_Feathers.wav",
            "06_On The Brink Of Collapse.wav"
        ],
        titles: [
            "Cherry Tree",
            "Fruit Birth",
            "Tales Of The Canary Cage",
            "Grave Of",
            "Feathers",
            "On The Bring Of Collapse"
        ],
        folder: "Tales Of The Canaray Cage"
    }

};


/* AUDIO ENGINE */

const aboutAudio = new Audio();

aboutAudio.preload = "none";

const AUDIO_BASE_URL = "https://audio.thorjn.com/";

let activeRelease = null;
let activeTrack = 0;


/* FORMAT TIME */

function formatAboutTime(seconds) {

    if (!Number.isFinite(seconds)) {
        return "00:00";
    }

    const minutes = Math.floor(seconds / 60);

    const remainingSeconds = Math.floor(seconds % 60);

    return (
        String(minutes).padStart(2, "0") +
        ":" +
        String(remainingSeconds).padStart(2, "0")
    );

}


/* CREATE RELEASE PLAYERS */

const releaseCards = document.querySelectorAll(".release-card[data-playlist]");

releaseCards.forEach(card => {

    const releaseKey = card.dataset.playlist;

    const playlist = releasePlaylists[releaseKey];

    const releaseInfo = card.querySelector(".release-info");

    if (!playlist || !releaseInfo) {
        return;
    }

    const player = document.createElement("div");

    player.className = "about-release-player";

    player.dataset.playlist = releaseKey;

    player.innerHTML = `

        <div class="about-player-controls">

            <button class="about-player-button previous" aria-label="Previous track">
                ⏪
            </button>

            <button class="about-player-button play" aria-label="Play">
                ▶
            </button>

            <button class="about-player-button next" aria-label="Next track">
                ⏩
            </button>

            <div class="about-player-track">
                ${playlist.titles[0]}
            </div>

            <button class="about-playlist-button">
                ▼
            </button>

        </div>

        <div class="about-player-progress">

            <span class="about-player-time current-time">00:00</span>

            <input
                class="about-player-seek"
                type="range"
                min="0"
                max="100"
                value="0"
                step="0.1"
                aria-label="Track progress"
            >

            <span class="about-player-time total-time">00:00</span>

        </div>

        <div class="about-playlist-menu"></div>

    `;

    releaseInfo.appendChild(player);


    /* PLAYER ELEMENTS */

    const playButton = player.querySelector(".play");
    const previousButton = player.querySelector(".previous");
    const nextButton = player.querySelector(".next");
    const playlistButton = player.querySelector(".about-playlist-button");

    const trackDisplay = player.querySelector(".about-player-track");

    const currentTimeDisplay = player.querySelector(".current-time");
    const totalTimeDisplay = player.querySelector(".total-time");

    const seekBar = player.querySelector(".about-player-seek");

    const playlistMenu = player.querySelector(".about-playlist-menu");


    /* BUILD TRACK MENU */

    playlist.tracks.forEach((track, index) => {

        const option = document.createElement("button");

        option.className = "about-track-option";

        option.innerHTML = `
            <span class="about-track-number">
                ${String(index + 1).padStart(2, "0")}
            </span>

            <span class="about-track-name"></span>
        `;

        option.querySelector(".about-track-name").textContent =
            playlist.titles[index];

        option.addEventListener("click", event => {

            event.stopPropagation();

            playReleaseTrack(releaseKey, index);

            playlistMenu.classList.remove("open");

        });

        playlistMenu.appendChild(option);

    });


    /* PLAY / PAUSE */

    playButton.addEventListener("click", () => {

        if (activeRelease === releaseKey) {

            if (aboutAudio.paused) {
                aboutAudio.play().catch(() => {});
            } else {
                aboutAudio.pause();
            }

        } else {

            playReleaseTrack(releaseKey, 0);

        }

    });


    /* PREVIOUS / NEXT */

    previousButton.addEventListener("click", () => {

        if (activeRelease !== releaseKey) {
            playReleaseTrack(releaseKey, 0);
            return;
        }

        const previousTrack =
            (activeTrack - 1 + playlist.tracks.length) %
            playlist.tracks.length;

        playReleaseTrack(releaseKey, previousTrack);

    });


    nextButton.addEventListener("click", () => {

        if (activeRelease !== releaseKey) {
            playReleaseTrack(releaseKey, 0);
            return;
        }

        const nextTrack =
            (activeTrack + 1) % playlist.tracks.length;

        playReleaseTrack(releaseKey, nextTrack);

    });


    /* PLAYLIST DROPDOWN */

    playlistButton.addEventListener("click", event => {

        event.stopPropagation();

        const wasOpen = playlistMenu.classList.contains("open");

        document.querySelectorAll(".about-playlist-menu").forEach(menu => {
            menu.classList.remove("open");
        });

        if (!wasOpen) {
            playlistMenu.classList.add("open");
        }

    });


    playlistMenu.addEventListener("click", event => {
        event.stopPropagation();
    });


    /* SEEK BAR */

    seekBar.addEventListener("input", () => {

        if (activeRelease !== releaseKey) {
            return;
        }

        if (Number.isFinite(aboutAudio.duration)) {

            aboutAudio.currentTime =
                (seekBar.value / 100) * aboutAudio.duration;

        }

    });

});


/* PLAY A TRACK */

function playReleaseTrack(releaseKey, trackIndex) {

    const playlist = releasePlaylists[releaseKey];

    if (!playlist) {
        return;
    }

    activeRelease = releaseKey;
    activeTrack = trackIndex;

    const trackPath =
        "site_audio/thorjn_audios/" +
        playlist.folder +
        "/" +
        playlist.tracks[trackIndex];

    const cloudflareTrackPath = trackPath.replace(/\.wav$/i, ".mp3");

    aboutAudio.src = encodeURI(
        AUDIO_BASE_URL + cloudflareTrackPath
    );

    aboutAudio.load();

    updateAboutPlayers();

    aboutAudio.play().catch(error => {

        console.error("Unable to play track:", aboutAudio.src, error);

        updateAboutPlayers();

    });

}


/* UPDATE PLAYER INTERFACES */

function updateAboutPlayers() {

    document.querySelectorAll(".about-release-player").forEach(player => {

        const releaseKey = player.dataset.playlist;

        const playlist = releasePlaylists[releaseKey];

        const isActive = activeRelease === releaseKey;

        const playButton = player.querySelector(".play");

        const trackDisplay = player.querySelector(".about-player-track");

        const currentTimeDisplay = player.querySelector(".current-time");

        const totalTimeDisplay = player.querySelector(".total-time");

        const seekBar = player.querySelector(".about-player-seek");

        const trackOptions = player.querySelectorAll(".about-track-option");

        const index = isActive ? activeTrack : 0;

        trackDisplay.textContent = playlist.titles[index];

        playButton.textContent =
            isActive && !aboutAudio.paused ? "❚❚" : "▶";

        playButton.setAttribute(
            "aria-label",
            isActive && !aboutAudio.paused ? "Pause" : "Play"
        );

        if (isActive) {

            currentTimeDisplay.textContent =
                formatAboutTime(aboutAudio.currentTime);

            totalTimeDisplay.textContent =
                formatAboutTime(aboutAudio.duration);

            seekBar.value =
                Number.isFinite(aboutAudio.duration) &&
                aboutAudio.duration > 0
                    ? (aboutAudio.currentTime / aboutAudio.duration) * 100
                    : 0;

        } else {

            currentTimeDisplay.textContent = "00:00";
            totalTimeDisplay.textContent = "00:00";
            seekBar.value = 0;

        }

        trackOptions.forEach((option, optionIndex) => {

            option.classList.toggle(
                "active",
                isActive && optionIndex === activeTrack
            );

        });

    });

}


/* AUDIO EVENTS */

aboutAudio.addEventListener("play", updateAboutPlayers);

aboutAudio.addEventListener("pause", updateAboutPlayers);

aboutAudio.addEventListener("loadedmetadata", updateAboutPlayers);

aboutAudio.addEventListener("timeupdate", updateAboutPlayers);


/* AUTOMATIC NEXT TRACK*/

aboutAudio.addEventListener("ended", () => {

    if (!activeRelease) {
        return;
    }

    const playlist = releasePlaylists[activeRelease];

    const nextTrack =
        (activeTrack + 1) % playlist.tracks.length;

    playReleaseTrack(activeRelease, nextTrack);

});


/* CLOSE DROPDOWNS */

document.addEventListener("click", () => {

    document.querySelectorAll(".about-playlist-menu").forEach(menu => {

        menu.classList.remove("open");

    });

});

/* COLLAPSE FUNCTION */

document.querySelectorAll('.section-toggle').forEach(button => {

    button.addEventListener('click', () => {

        const contentId = button.getAttribute('aria-controls');
        const content = document.getElementById(contentId);

        const isExpanded = button.getAttribute('aria-expanded') === 'true';

        button.setAttribute('aria-expanded', !isExpanded);

        content.classList.toggle('collapsed', isExpanded);

    });

});