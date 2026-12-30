import libraryOrganizer from "../images/en-US/library-organizer.webp";
import nextTrack from "../images/en-US/next-track.webp";
import playlistPlayer from "../images/en-US/playlist-player.webp";
import spectrumQuality from "../images/en-US/spectrum-quality.webp";
import tagFixer from "../images/en-US/tag-fixer.webp";
import trackHub from "../images/en-US/track-hub.webp";
import trackHubActions from "../images/en-US/track-hub-actions.webp";
import trackSections from "../images/en-US/track-sections.webp";
import trackSectionsCues from "../images/en-US/track-sections-cues.webp";
import transitions from "../images/en-US/transitions.webp";
import volumeNormalizer from "../images/en-US/volume-normalizer.webp";
import type { DocContent } from "../types";

// Names in ** are the app's own (src/locales/en in beat-encoder-utilities):
// when the app renames one, change it here and in pt-BR.ts.
const content: DocContent = {
  ui: {
    name: "Documentation",
    overview: "Overview",
    pages: "All pages",
    onThisPage: "On this page",
    previous: "Previous",
    next: "Next",
    pro: "Pro",
    note: "Good to know",
    warning: "Careful",
    help: "Didn't find your answer?",
    helpLink: "Write to us",
    zoom: "Zoom in",
    close: "Close",
  },
  groups: {
    start: "Get started",
    tracks: "Prepare your tracks",
    mix: "Mix Studio",
    reference: "Reference",
  },
  pages: {
    overview: {
      title: "Documentation",
      summary: "How to get every track ready to play, build your sets and send them to your DJ Library with Beat Encoder Utilities.",
      sections: [
        {
          id: "start",
          title: "New here?",
          blocks: [
            "Install the app, choose your music folder and run your first analysis. It takes a few minutes, and nothing in your files changes until you say so.",
            { cards: ["install", "first-steps"] },
          ],
        },
        {
          id: "tracks",
          title: "Prepare your tracks",
          blocks: [
            "Four tools find what is wrong with a track and fix it. Track Hub, in beta, brings them together on one screen.",
            { cards: ["track-hub", "library-organizer", "tag-fixer", "spectrum-quality", "track-sections", "volume-normalizer"] },
          ],
        },
        {
          id: "mix",
          title: "Build and take your set",
          blocks: [
            "Mix Studio is where you put playlists together, hear how two tracks mix, play the whole set and write the result to your DJ Library.",
            { cards: ["playlists", "next-track", "transitions", "sync", "export-m3u8"] },
          ],
        },
        {
          id: "reference",
          title: "Look something up",
          blocks: [{ cards: ["search", "settings", "plans", "troubleshooting"] }],
        },
      ],
    },

    install: {
      title: "Install the app",
      summary: "Download Beat Encoder Utilities for Mac or Windows and sign in.",
      sections: [
        {
          id: "mac",
          title: "Install on a Mac",
          blocks: [
            {
              steps: [
                "Go to [Download](/#download) and pick **Apple processors** for a Mac with an M-series chip, or **Intel processors** for an older one. The Apple menu, **About This Mac**, tells you which one you have.",
                "Open the downloaded file and drag the app into **Applications**.",
                "Open the app. The first time, macOS may say that it comes from an unidentified developer. If so, close the message, open **System Settings**, then **Privacy & Security**, and choose **Open Anyway**.",
              ],
            },
          ],
        },
        {
          id: "windows",
          title: "Install on Windows",
          blocks: [
            "The simplest way is the Microsoft Store: it picks the right version for your computer and keeps the app updated.",
            {
              steps: [
                "Go to [Download](/#download) and choose **Get it from Microsoft Store**.",
                "If you prefer the installer, pick **Intel or AMD processors** (most computers) or **ARM processors**, and open the downloaded file.",
                "Windows SmartScreen may warn you about the installer. Choose **More info**, then **Run anyway**. The Store version doesn't show this warning.",
              ],
            },
          ],
        },
        {
          id: "sign-in",
          title: "Sign in",
          blocks: [
            "The app needs an account, also on the free plan. The account is created the first time you sign in.",
            {
              steps: [
                "Choose **Continue with Google**, or type your email and choose **Email me a link**.",
                "Finish in your browser. If you asked for a link, open it on the same computer.",
                "Go back to the app. It opens by itself when the sign-in is done.",
              ],
            },
            { note: "If you bought Pro, sign in with the same email you used at checkout. That is how your license finds you." },
          ],
        },
        {
          id: "update",
          title: "Update the app",
          blocks: [
            "When a new version is out, the app shows **Update available**. Choose **Download the new version** and install it over the old one. Your library, analyses and playlists stay. The Microsoft Store version updates itself.",
          ],
        },
      ],
    },

    "first-steps": {
      title: "First steps",
      summary: "Choose your music folder, scan it and check your first tracks.",
      sections: [
        {
          id: "folder",
          title: "1. Choose your music folder",
          blocks: [
            "Every tool works inside one folder, with everything in its subfolders. The app reads FLAC, MP3, AIFF, WAV and M4A files.",
            {
              steps: [
                "Open **Settings** in the sidebar.",
                "Under **Base Music Folder**, choose **Browse** and pick the folder that holds your music.",
              ],
            },
            { note: "Not ready to point the app at your whole library? Copy a few tracks into a new folder and try it there. You can change the folder at any time." },
          ],
        },
        {
          id: "scan",
          title: "2. Scan it",
          blocks: [
            {
              steps: [
                "Open **Spectrum & Quality** in the sidebar.",
                "Choose **Sync & Scan Library**. The app lists the tracks in your folder. It reads them and doesn't change them.",
              ],
            },
            "Scan again whenever you add music, so the new tracks show up everywhere in the app.",
          ],
        },
        {
          id: "analyze",
          title: "3. Analyze a few tracks",
          blocks: [
            {
              steps: [
                "Choose **Select Multiple** and tick some tracks.",
                "Choose **Analyze selected**. You can keep using the app meanwhile, or choose **Stop**.",
                "Read the **Quality Verdict** of each track. [Spectrum & Quality](/documentation/spectrum-quality/) explains what each one means.",
              ],
            },
          ],
        },
        {
          id: "next",
          title: "4. Decide what comes next",
          blocks: [
            {
              list: [
                "Files all over the place? [Organize your folders](/documentation/library-organizer/).",
                "Unknown Artist everywhere? [Fix your tags](/documentation/tag-fixer/).",
                "Some tracks much louder than others? [Level them](/documentation/volume-normalizer/).",
                "Files in order and a gig coming up? [Build a playlist](/documentation/playlists/).",
              ],
            },
          ],
        },
        {
          id: "safe",
          title: "What the app does to your files",
          blocks: [
            {
              list: [
                "Scanning, analyzing and previewing never change a file.",
                "Moves, tags, volume and cues only change after you have seen them and confirmed.",
                "Your music stays on your computer. Nothing is uploaded.",
                "Analyses are kept in a folder called **.beat-encoder-utilities** inside your music folder. Leave it there: it also holds what is needed to undo moves.",
              ],
            },
            { warning: "The app can move and rewrite files, so keep a backup of your library, as you should with any tool that does." },
          ],
        },
      ],
    },

    "track-hub": {
      title: "Track Hub",
      summary: "All your tracks on one screen, with what each one still needs.",
      sections: [
        {
          id: "turn-on",
          title: "Turn it on",
          blocks: [
            "Track Hub is in beta, so it starts switched off.",
            {
              steps: [
                "Open **Settings** and turn on **Use Track Hub**.",
                "Track Hub takes the place of the four separate tools in the sidebar, and the app opens on it. The tools are still there, under **Full tools**.",
              ],
            },
          ],
        },
        {
          id: "find",
          title: "See what needs work",
          blocks: [
            {
              steps: [
                "Choose **Sync & Scan Library** if you have added music.",
                "Look at the counts at the top. Choose one to list exactly those tracks.",
              ],
            },
            {
              table: {
                head: ["Count", "What it holds"],
                rows: [
                  ["**Not analyzed**", "Tracks without a quality verdict yet"],
                  ["**Off-target loudness**", "Tracks far from the target you chose in the Volume Normalizer"],
                  ["**Tag issues**", "Tracks with a missing or placeholder tag the app can suggest a value for"],
                  ["**To organize**", "Tracks that are not where your folder structure puts them"],
                ],
              },
            },
            {
              image: {
                src: trackHub,
                width: 2232,
                height: 1382,
                alt: "Track Hub with five counts at the top: 24 tracks, 6 not analyzed, 14 with off-target loudness, 4 with tag issues and 10 to organize. The list of tracks is below.",
                caption: "The counts are buttons: choose **Tag issues** and the list shows only those tracks.",
              },
            },
            "Choose a column heading to sort, or **Filters** to narrow the list. The search box takes the same words as [everywhere else](/documentation/search/). Choose a track to see its details on the right.",
          ],
        },
        {
          id: "fix",
          title: "Fix the tracks you pick",
          blocks: [
            {
              steps: [
                "Tick the tracks you want to work on.",
                "Choose **Analyze**, **Fix tags**, **Normalize** or **Organize** in the bar that appears.",
                "Check what the window proposes and confirm.",
              ],
            },
            {
              image: {
                src: trackHubActions,
                width: 2232,
                height: 1036,
                alt: "Three tracks ticked in the Track Hub list. Above it, a bar says 3 tracks selected and has the buttons Analyze, Fix tags, Normalize and Organize.",
                caption: "With tracks ticked, the bar with the four actions appears above the list.",
              },
            },
            "**Normalize** is part of Pro.",
            { note: "**Tag issues** and **To organize** are counted after a scan. After fixing, choose **Sync & Scan Library** again to bring the counts up to date." },
          ],
        },
      ],
    },

    "library-organizer": {
      title: "Library Organizer",
      summary: "Move loose files into tidy folders, see the plan first and undo it if you change your mind.",
      sections: [
        {
          id: "organize",
          title: "Organize your library",
          blocks: [
            {
              steps: [
                "Open **Library Organizer**.",
                "Set the **Folder Structure**. Add **Genre**, **Artist**, **Year**, **Month** or **Album**, and drag them into order. The first is the outermost folder. The **Preview** line shows an example.",
                "To sort only loose files and leave your subfolders alone, turn on **Only root files**.",
                "Choose **Preview Organization Plan**. Nothing moves yet.",
                "Look through the **Move Plan**. Each line shows where a file is and where it would go. Choose a line for its details.",
                "Choose **Execute** to move the files.",
              ],
            },
            {
              image: {
                src: libraryOrganizer,
                width: 1872,
                height: 916,
                alt: "The Move Plan with ten files. Each line has the current place of a file and, in blue, its new one, such as Tech House/Corda Norte/2024. The Execute button is above the list.",
                caption: "The new place of each file is in blue. The two that would go to an **Unknown Artist** folder need their tags fixed first.",
              },
            },
            "File names stay as they are; only the folder changes. Folders that end up empty are removed.",
            { note: "The folders come from the tags in your files. If many tracks would land in an Unknown folder, [fix the tags](/documentation/tag-fixer/) first." },
          ],
        },
        {
          id: "undo",
          title: "Undo a move",
          blocks: [
            {
              steps: [
                "Right after moving, choose **Undo this batch**.",
                "Later, open **Applied batches**, find the run and choose **Revert**.",
              ],
            },
            "This also works for a run that you stopped halfway.",
          ],
        },
        {
          id: "conflicts",
          title: "When a move is blocked",
          blocks: [
            "If a file with the same name is already in the new place, the move is marked **Blocked** and your file stays where it is. Nothing is overwritten.",
            {
              steps: [
                "Choose **Show conflicts only**.",
                "If both files have the same size, choose **Verify duplicate** to compare them.",
                "If the content is identical, you can delete the extra copy with **Delete this file**. If it is different, keep both.",
              ],
            },
            { warning: "Deleting a duplicate is permanent. It is the one thing in the Organizer that can't be undone." },
          ],
        },
        {
          id: "various-artists",
          title: "Empty the Various Artists folder",
          pro: true,
          blocks: [
            "Turn on **Move VAs to Artists** before you preview. Each file filed under Various Artists goes to the listed artist that has at least two tracks in your library. If there's a tie, or nobody has two, the file stays put.",
          ],
        },
      ],
    },

    "tag-fixer": {
      title: "Tag Fixer",
      summary: "Fill in missing artists, titles, albums, genres and years, with your approval on each one.",
      sections: [
        {
          id: "fix",
          title: "Fix missing tags",
          blocks: [
            {
              steps: [
                "Open **Tag Fixer**.",
                "Under **Fields**, leave ticked only what you want to fix.",
                "Choose **Scan for Missing Tags**. Nothing is written yet.",
                "Go through **Proposed Fixes**. Each one shows the current value, the suggestion and where it came from. Correct a suggestion by typing over it, and untick the files you want to leave alone.",
                "Choose **Apply** to write the tags.",
              ],
            },
            {
              image: {
                src: tagFixer,
                width: 1872,
                height: 1030,
                alt: "Proposed Fixes for three files. Each field has the current value crossed out, the suggestion in a text box and a label with its source: filename, folder or normalized.",
                caption: "The old value is crossed out, the suggestion can be edited, and the label on the right says [where it came from](#sources).",
              },
            },
            "Your files stay where they are and keep their names.",
            { warning: "Tag changes have no undo button, so look through the list before you apply." },
          ],
        },
        {
          id: "sources",
          title: "Where suggestions come from",
          blocks: [
            "The app looks for empty tags and placeholders such as Unknown Artist, and works out a value on your computer. It doesn't look anything up online.",
            {
              table: {
                head: ["Source", "What it means"],
                rows: [
                  ["**filename**", "Read from a name such as Artist - Title"],
                  ["**folder**", "Read from the folder the file is in, for the album"],
                  ["**normalized**", "The tag was there, but messy: a full date becomes a year, techno becomes Techno"],
                ],
              },
            },
            { note: "Files named Artist - Title give the best results. A file called Track 07 has nothing to read, so it gets no title suggestion." },
          ],
        },
        {
          id: "several-artists",
          title: "Tracks with several artists",
          pro: true,
          blocks: [
            "Turn on **Group multi-artist tags into one artist** to keep only the artist you have the most tracks by. With it off, the suggestion lists every artist in the file name, separated by commas.",
          ],
        },
      ],
    },

    "spectrum-quality": {
      title: "Spectrum & Quality",
      summary: "Find out what each file is really worth, whatever its label says.",
      sections: [
        {
          id: "analyze",
          title: "Analyze your tracks",
          blocks: [
            {
              steps: [
                "Open **Spectrum & Quality** and choose **Sync & Scan Library**.",
                "Choose **Select Multiple**, tick the tracks, or use **Select all**, then choose **Analyze selected**.",
                "To analyze a single track, open its **Track Actions** menu and choose **Analyze Audio**.",
              ],
            },
            "On the free plan the results are temporary. Pro keeps them between sessions.",
          ],
        },
        {
          id: "verdicts",
          title: "What the verdicts mean",
          blocks: [
            {
              table: {
                head: ["Verdict", "What it means"],
                rows: [
                  ["**Genuine Lossless Master**", "The full sound a lossless file promises"],
                  ["**Legit 320 kbps MP3**", "A real 320 kbps file"],
                  ["**Genuine High-Bitrate MP3**", "An honest MP3, shown with its own bitrate"],
                  ["**Uncertain (Faint Treble Edge)**", "An MP3 with too little treble to tell. Not an accusation: filtered tracks and a cappellas often end up here"],
                  ["**Suspected ~320k Transcode**", "Probably a 320 kbps MP3 saved as lossless"],
                  ["**Suspected ~192k Transcode**", "Probably made from a 192 to 256 kbps file"],
                  ["**Fake Transcode (128kbps Cutoff)**", "Made from a low-quality file. Worth replacing"],
                ],
              },
            },
            "Each track also gets a score out of 100 and a badge: **HQ**, **Good**, **Regular** or **Low**. A clipped track can't be better than **Good**. Loudness never changes the score.",
            { note: "A verdict is an estimate based on the sound itself. Listen before you delete anything." },
          ],
        },
        {
          id: "spectrogram",
          title: "Look at one track closely",
          blocks: [
            {
              steps: [
                "Open the track's **Track Actions** menu and choose **View Spectrogram**.",
                "Time runs from left to right and pitch from bottom to top; brighter is louder. A hard ceiling with nothing above it is the mark of a compressed source.",
                "Drag the two ends of **Spectrum Window** to look at one part of the track.",
                "Read **What to do** for the suggested fix, and choose **Understand the evaluation** to see how the score was reached.",
              ],
            },
            {
              image: {
                src: spectrumQuality,
                width: 1880,
                height: 868,
                alt: "Spectrogram of a FLAC file. The sound stops in a straight line at about 16.8 kHz, with only black above it.",
                caption: "This FLAC was made from a 128 kbps MP3. The sound stops dead at about 16.8 kHz; in a genuine lossless file it goes on almost to the top.",
              },
            },
            {
              table: {
                head: ["Measure", "What to look for"],
                rows: [
                  ["**Cutoff Frequency**", "How high the sound reaches. Above 20.5 kHz is right for lossless, about 20 kHz for a 320 kbps MP3"],
                  ["**True Peak**", "The loudest instant. Red means clipped: the wave was cut off. Amber means a peak between samples, and the file is intact"],
                  ["**Integrated Loudness**", "The overall volume, compared with your target in the [Volume Normalizer](/documentation/volume-normalizer/)"],
                ],
              },
            },
          ],
        },
        {
          id: "bpm-key",
          title: "BPM and key",
          blocks: [
            "The app uses the BPM and key in your tags. If a track has none, it estimates them from the audio and says that they are estimates. Keys are shown with their Camelot code, such as 8A.",
          ],
        },
        {
          id: "relocate",
          title: "Clear out files that moved or vanished",
          blocks: [
            "If you moved files outside the app, choose **Relocate Missing Files**. The app looks for them in your music folder and reconnects the ones it finds. The ones it doesn't find are taken off the app's list. No music file is deleted.",
          ],
        },
      ],
    },

    "track-sections": {
      title: "Track sections & cues",
      summary: "See where the intro, breakdowns and drops are, and turn the suggestions into memory cues.",
      sections: [
        {
          id: "sections",
          title: "See how a track is built",
          blocks: [
            {
              steps: [
                "[Analyze the track](/documentation/spectrum-quality/#analyze).",
                "Open its spectrogram. The sections are below it, from **Intro** to **Outro**.",
                "Choose a section to play from there.",
              ],
            },
            {
              image: {
                src: trackSections,
                width: 1880,
                height: 954,
                alt: "A spectrogram with a colored bar below it that divides the track into intro, groove, breakdown, build-up, drop, second breakdown, build-up, second drop and outro. The start time of each one is listed under the bar.",
                caption: "The colored bar follows the spectrogram. Below it are the start of each section and the points to mix in and out.",
              },
            },
            "Free accounts see the names of the sections. Their times, and playing from them, are part of Pro.",
            { note: "Sections are estimates, so names and times can be wrong. If a track says **Analyse again to see sections**, it was analyzed by an older version of the app." },
          ],
        },
        {
          id: "cues",
          title: "Accept suggested cues",
          pro: true,
          blocks: [
            "**Suggested cues** marks where to mix in and out, the first drop, the main breakdown and the main drop.",
            {
              steps: [
                "In the same window, play a suggested cue to hear where it falls.",
                "Move it with **One bar earlier** or **One bar later** if it's off.",
                "Choose **Accept**. It now says **Waiting for Sync**. **Undo** takes it back.",
                "[Sync](/documentation/sync/) to add the accepted cues to your DJ Library as memory cues.",
              ],
            },
            {
              image: {
                src: trackSectionsCues,
                width: 1872,
                height: 262,
                alt: "List of five suggested cues with their times: mix in, first drop, main breakdown, main drop and mix out. The first drop was accepted and says Waiting for Sync, with an Undo button; the others have an Accept button.",
                caption: "Here the first drop was accepted. The arrows beside a time move the cue one bar.",
              },
            },
            "The cues you already have are never changed. A track holds up to ten memory cues; if it's full, the Sync window tells you which ones are still waiting.",
          ],
        },
        {
          id: "off",
          title: "Turn it off",
          blocks: ["If you don't use sections, turn off **Track sections** in **Settings**. The app stops looking for them and hides them. Cues that you already accepted still go out with the next Sync."],
        },
      ],
    },

    "volume-normalizer": {
      title: "Volume Normalizer",
      summary: "Bring every track to the same loudness, and compare before and after.",
      sections: [
        {
          id: "target",
          title: "Choose a target",
          pro: true,
          blocks: [
            "The whole Volume Normalizer is part of Pro. Pick one of the **Target Presets**; the app uses it wherever it judges loudness.",
            {
              table: {
                head: ["Target", "Loudness", "Peak ceiling", "For"],
                rows: [
                  ["**DJ Master**", "−9 LUFS", "−0.1 dBFS", "Clubs and DJ sets"],
                  ["**Streaming**", "−14 LUFS", "−1 dBFS", "Streaming platforms"],
                  ["**Conservative**", "−16 LUFS", "−2 dBFS", "Classical, ambient and acoustic music"],
                ],
              },
            },
            "A track within 1 dB of the target needs no correction.",
          ],
        },
        {
          id: "level",
          title: "Level your tracks",
          blocks: [
            {
              steps: [
                "[Analyze the tracks](/documentation/spectrum-quality/#analyze) first, so that their loudness is known.",
                "Open **Volume Normalizer**. The **Fix** column says what each track needs.",
                "Choose a filter such as **Turn down** or **Turn up**. It selects those tracks and sets the right mode.",
                "Check the selection and apply. FLAC, WAV and AIFF files go to **Pending review**; MP3s change right away.",
                "Analyze the changed tracks again in your DJ software, so that its auto-gain matches the new volume.",
              ],
            },
            {
              image: {
                src: volumeNormalizer,
                width: 2272,
                height: 1308,
                alt: "The track list of the Volume Normalizer, with loudness, true peak and the Fix column. One track says Declip, then Gain; three say Gain with a value in dB; three say Nothing to do.",
                caption: "The filters are above the list, each with its number of tracks. The **Fix** column has the answer for each one.",
              },
            },
          ],
        },
        {
          id: "modes",
          title: "The correction modes",
          blocks: [
            {
              table: {
                head: ["Mode", "Files", "What it does"],
                rows: [
                  ["**Gain (lossless files)**", "FLAC, WAV, AIFF", "Turns the track up or down without touching its dynamics. A peak ceiling can stop it short of the target"],
                  ["**Lossless MP3 Gain**", "MP3", "Changes the volume in steps of 1.5 dB with no loss of quality. **Revert Gain** takes it back"],
                  ["**Declip Repair**", "FLAC, WAV, AIFF", "Repairs light clipping. Do this before Gain. It refuses tracks too damaged to repair"],
                ],
              },
            },
            "**Go louder by limiting peaks** gets a track to the target when its peaks are in the way. It reduces the dynamics, so it's off until you turn it on.",
            "M4A files can be analyzed but not corrected, because that would cost quality.",
          ],
        },
        {
          id: "review",
          title: "Listen, then confirm",
          blocks: [
            "Lossless files are processed into a separate folder. Your originals don't change until you confirm.",
            {
              steps: [
                "Go to **Pending review** and choose **Load A/B player** on a track.",
                "Switch between **Original** and **Processed**. Choose **Level-matched** to compare the quality without the difference in volume.",
                "Choose **Confirm** to replace the original, or **Discard** to throw the processed file away.",
              ],
            },
            { warning: "Confirming replaces your original file and can't be undone in the app." },
          ],
        },
      ],
    },

    playlists: {
      title: "Playlists",
      summary: "Browse the playlists in your DJ Library, edit them, build your own and play them as a set.",
      sections: [
        {
          id: "open",
          title: "Open your playlists",
          blocks: [
            {
              steps: [
                "Open your DJ software at least once on this computer, so that it has a library.",
                "Open **Mix Studio**. The playlists from your DJ Library are listed on the left, below **Your playlists**.",
                "Choose one to see its tracks, and press play on any of them to [hear the playlist from there](/documentation/playlists/#play). **Refresh** reads the library again.",
              ],
            },
            {
              table: {
                head: ["Status", "What it means"],
                rows: [
                  ["**In library**", "The file is in your music folder"],
                  ["**Not in library**", "The file exists, but outside your music folder"],
                  ["**Moved**", "The file is no longer where your DJ Library says, and the app found it somewhere else"],
                  ["**File missing**", "The file wasn't found"],
                  ["**Streaming**", "A track from a streaming service, with no file"],
                ],
              },
            },
          ],
        },
        {
          id: "build",
          title: "Build a playlist",
          blocks: [
            {
              steps: [
                "Choose **New Playlist** in **Your playlists** and give it a name.",
                "Choose **Add tracks**. Search your library, or filter by key, BPM, genre and year.",
                "Tick the tracks and choose **Add**.",
                "Drag the tracks into order. [Compatible tracks](/documentation/next-track/), below the list, helps you find the next one.",
              ],
            },
            "Your playlists live in the app until you [Sync](/documentation/sync/) or [export](/documentation/export-m3u8/) them.",
            { note: "Is a track missing from **Add tracks**? Choose **Sync & Scan Library** in **Spectrum & Quality** first." },
          ],
        },
        {
          id: "edit",
          title: "Edit a playlist from your DJ Library",
          blocks: [
            "You can add, remove, reorder, rename, duplicate and delete. Your DJ Library doesn't change until you [Sync](/documentation/sync/); until then an edited playlist is marked and can go back to how it was.",
            "**Copy to my playlists** gives you a separate copy to work on. Smart playlists are filled by their own rules, so they are read-only here, but you can copy them.",
          ],
        },
        {
          id: "play",
          title: "Play a playlist through",
          blocks: [
            {
              steps: [
                "Press play on the track you want to start from. It plays from its beginning, and the tracks after it follow in order.",
                "Use the player at the bottom of the app to pause, to move within the track, or to go to the **Previous track** or the **Next track**.",
                "Look at **Next** in the player to see which track comes next and how it comes in.",
              ],
            },
            {
              image: {
                src: playlistPlayer,
                width: 2352,
                height: 1180,
                alt: "A playlist in Mix Studio with its third track, Salt Lanterns, playing. The player below has the play button, Previous, Next, the Mix button, the text Next: Warm Static, saved mix, and a bar to move within the track.",
                caption: "The player at the bottom: Salt Lanterns is playing, and Warm Static comes next with the transition saved for the two.",
              },
            },
            "The music goes on when you open another playlist or another page of the app. A preview that you start somewhere else pauses it; press play in the player to go on.",
            "You can change the playlist while it plays, and the player follows the new order. A track without a file, such as one from a streaming service, is skipped, and the player tells you which.",
          ],
        },
        {
          id: "mix",
          title: "Mix the tracks as they play",
          pro: true,
          blocks: [
            "With **Mix** on in the player, each track is mixed into the next. It is on every time you open the app. After the name of the next track, the player says how it comes in:",
            {
              list: [
                "**saved mix**: you saved a [transition](/documentation/transitions/) for these two tracks, and you hear it as you saved it.",
                "**default mix**: you haven't saved one, so the app mixes them the way the transition view would open them: over 16 bars, or 8 if there isn't room, with **Fade** and **Bass swap** on.",
                "**no mix**: the next track starts when this one ends. The player gives the reason.",
              ],
            },
            "In a mix, the incoming track plays at the tempo of the other one. It then goes back to its own over 8 bars.",
            {
              table: {
                head: ["Reason for no mix", "What it means"],
                rows: [
                  ["**no beat grid**", "One of the two tracks isn't analyzed in your DJ software. Analyze it there, then close the player and press play again"],
                  ["**tempos too far apart**", "They are more than 6% apart, also at half or double time"],
                  ["**too short**", "One of the two has no room for a mix of 8 bars"],
                  ["**clashes with the last mix**", "This mix would begin before the previous one is over"],
                  ["**past its start**", "The track is already past the point where the mix would begin, for example because you moved ahead in it"],
                  ["**Mix is off**", "Choose **Mix** in the player to turn it on"],
                ],
              },
            },
            "On the free plan, **Mix** can't be turned on and the tracks play one after the other.",
          ],
        },
        {
          id: "moved",
          title: "Reconnect tracks that moved",
          blocks: [
            {
              steps: [
                "Open a playlist with tracks marked **Moved**.",
                "Choose **Relocate** on one of them, or relocate all the moved tracks at once.",
                "[Sync](/documentation/sync/). Each track points at its new place and keeps its cues and history, in every playlist that has it.",
              ],
            },
          ],
        },
      ],
    },

    "next-track": {
      title: "Find the next track",
      summary: "Get suggestions from your own library that fit in tempo and key.",
      sections: [
        {
          id: "find",
          title: "Get suggestions",
          blocks: [
            {
              steps: [
                "Open a playlist in **Mix Studio** and choose a track.",
                "Look at **Compatible tracks** below the list. The best matches come first.",
                "Choose where the energy should go with the buttons under the heading.",
                "Choose **Add after** to put a suggestion right after the track you chose.",
              ],
            },
            {
              image: {
                src: nextTrack,
                width: 2188,
                height: 1202,
                alt: "A playlist in Mix Studio with the second track, Salt Lanterns in 9A, ticked. Below it, Compatible tracks lists suggestions with BPM, key, intro length and an Add after button.",
                caption: "Suggestions for a track in 9A at 123 BPM: first the same key, then the keys next to it.",
              },
            },
            "Press play on a suggestion to hear it on its own. If a playlist was playing, this ends it.",
            "A suggestion is within 6% of the tempo, or fits at half or double time. The track you choose needs a BPM and a key, from its tags or from an [analysis](/documentation/spectrum-quality/#bpm-key).",
          ],
        },
        {
          id: "energy",
          title: "The energy moves",
          blocks: [
            "Keys are written as on the Camelot wheel. These examples start from a track in 8A.",
            {
              table: {
                head: ["Move", "From 8A to", "When to use it"],
                rows: [
                  ["**All compatible**", "Best key first", "Every track in a compatible tempo"],
                  ["**Diagonal**", "9B or 7B", "A change of mood that still fits, brighter or darker"],
                  ["**+2 Energy boost**", "10A", "A clear lift for peak time. Keep the blend short"],
                  ["**−2 Energy drop**", "6A", "Bring the energy down"],
                  ["**+7 Semitone lift**", "3A", "The biggest lift. Few notes match, so cut fast"],
                  ["**−7 Semitone drop**", "1A", "The reverse of +7, also for a quick cut"],
                ],
              },
            },
            { note: "Choose **+2** or **+7** a second time to get its reverse." },
          ],
        },
        {
          id: "intro",
          title: "Long and short intros",
          pro: true,
          blocks: ["Suggestions also say **Long intro** or **Short intro**, so you know how much room you have to mix in. It shows on tracks that were analyzed with **Track sections** on."],
        },
      ],
    },

    transitions: {
      title: "Transitions",
      summary: "Line up two tracks bar by bar, hear them together and keep what works.",
      sections: [
        {
          id: "need",
          title: "Before you start",
          pro: true,
          blocks: [
            "The transition view is part of Pro. It uses the beat grid from your DJ software, so both tracks have to be in your DJ Library and analyzed there. If one isn't, the app says why and can still play one track after the other.",
          ],
        },
        {
          id: "line-up",
          title: "Line up two tracks",
          blocks: [
            {
              steps: [
                "In **Mix Studio**, choose a track and open one of its **Compatible tracks**. Or choose the round button between two tracks of a playlist.",
                "The track going out is on top, and the one coming in is below. Drag either of them, or use the buttons, until the drops line up.",
                "Choose an **Overlap** of 8, 16 or 32 bars.",
                "Choose the round play button, **Hear both**. The incoming track is brought to the tempo of the other one, with its pitch kept.",
              ],
            },
            {
              image: {
                src: transitions,
                width: 1992,
                height: 808,
                alt: "The transition view with Salt Lanterns going out on top and Warm Static coming in below. Blue lines mark an overlap of 16 bars. In its first half the incoming track gets louder, and in the second the outgoing one gets quieter. A dashed line marks the middle, where the bass changes track. Colored triangles mark the memory cues of both tracks, and the last eight bars of the overlap are red.",
                caption: "The overlap is between the blue lines, and the bass changes track at the dashed one. The triangles are memory cues. The thin strips show both tracks whole, with the overlap framed.",
              },
            },
            { note: "Do the kicks miss each other although the bars line up? The beat grid probably counts from the wrong beat. Set **Move by** to **Beats** and move a track one beat at a time." },
          ],
        },
        {
          id: "memory-cues",
          title: "Start from a memory cue",
          blocks: [
            "The memory cues that a track has in your DJ Library are marked on its waveforms, each in its own color. Point at a mark to see the cue's name, bar and time.",
            "Click a mark to start the overlap of that track there. Hot cues aren't shown.",
          ],
        },
        {
          id: "bass",
          title: "Avoid a bass clash",
          blocks: [
            "Bars where the low ends of both tracks play together are marked in red.",
            {
              list: [
                "**Bass swap** changes the low end from one track to the other in the middle of the overlap, so they never play at the same time.",
                "**Fade** brings the incoming track up in the first half and takes the outgoing one down in the second.",
              ],
            },
            "Both are on at first. Turn one off to hear the difference it makes.",
          ],
        },
        {
          id: "keep",
          title: "Save it and add cues",
          blocks: [
            {
              steps: [
                "Choose **Save**. The transition is there whenever these two tracks meet in this order, in any playlist, and you hear it when you [play the playlist through](/documentation/playlists/#mix).",
                "Choose **Add cues** to mark where the transition starts and, with **Bass swap** on, where the bass changes track, in both tracks.",
                "[Sync](/documentation/sync/) to write them to your DJ Library as memory cues. The start is called **Outro Mix start** in the track going out and **Intro Mix start** in the one coming in. The other cue is called **Bass swap** in both.",
              ],
            },
            "Until you Sync, **Take back** removes the cues that are waiting. Cues that are already in your DJ Library are never changed, so remove those in your DJ software. Cues you synced before version 0.4.1 keep their old names.",
          ],
        },
      ],
    },

    sync: {
      title: "Sync to your DJ Library",
      summary: "Write playlists, moved files and cues to your DJ Library, with a backup first.",
      sections: [
        {
          id: "sync",
          title: "Sync your changes",
          blocks: [
            {
              steps: [
                "Close your DJ software. Sync doesn't run while it's open.",
                "In **Mix Studio**, choose the Sync button at the top right.",
                "Read the list of what will change: playlists, tracks and cues.",
                "Choose **Back up and sync**.",
                "Open your DJ software and check the result.",
              ],
            },
            "Playlists you made in the app go into a folder called **Beat Encoder**. Playlists you edited are updated where they are.",
            "On the free plan, each Sync counts toward your [10 Syncs and exports](/documentation/plans/).",
          ],
        },
        {
          id: "safe",
          title: "How your library is protected",
          blocks: [
            {
              list: [
                "Your DJ Library is copied before every Sync. The app shows where the copy is and keeps the last ten.",
                "All changes go in at once and are then checked. If the check fails, the backup is put back.",
                "Cues you already have are never changed or removed.",
              ],
            },
          ],
        },
        {
          id: "problems",
          title: "If you can't Sync",
          blocks: [
            {
              table: {
                head: ["What you see", "What to do"],
                rows: [
                  ["The button is off", "There is nothing to sync, or no music folder is chosen in **Settings**"],
                  ["You're asked to close your DJ software", "Quit it completely, then try again"],
                  ["It says your DJ software didn't close cleanly", "Open it, quit it normally, then try again"],
                  ["The version isn't supported yet", "Your library wasn't changed. [Export your playlists](/documentation/export-m3u8/) instead, and tell us which version you have"],
                  ["Some cues are still waiting", "The window gives the reason for each: the track isn't in your DJ Library, has no beat grid, or already has ten memory cues"],
                ],
              },
            },
          ],
        },
      ],
    },

    "export-m3u8": {
      title: "Export a playlist",
      summary: "Save any playlist as an M3U8 file for other DJ software and players.",
      sections: [
        {
          id: "export",
          title: "Export as M3U8",
          blocks: [
            {
              steps: [
                "Open the playlist in **Mix Studio** and choose **Export M3U8**.",
                "Choose the kind of **Paths** (see below).",
                "Choose **Choose file and export**, and pick where to save it.",
                "Open or import the file in the other program.",
              ],
            },
            "The file holds the list, not the music. Streaming tracks are left out, because they have no file. On the free plan, each export counts toward your [10 Syncs and exports](/documentation/plans/).",
          ],
        },
        {
          id: "paths",
          title: "Which paths to choose",
          blocks: [
            {
              table: {
                head: ["Paths", "Choose it when"],
                rows: [
                  ["**Absolute**", "The music stays where it is on this computer"],
                  ["**Relative**", "The playlist and the music travel together, for example on a USB drive that you use on Mac and Windows"],
                ],
              },
            },
            { note: "For a USB drive, save the playlist file on the same drive as the music. Tracks on another drive keep their full path and won't be found on a different computer." },
          ],
        },
      ],
    },

    search: {
      title: "Search & filters",
      summary: "Find any track by name, quality, format or numbers.",
      sections: [
        {
          id: "basics",
          title: "Search by words",
          blocks: ["Type part of an artist, title, album or file name in **Spectrum & Quality** or **Track Hub**. Every word has to match, and small typos are forgiven. Put a phrase in quotes to keep it together: `\"dark side\"`."],
        },
        {
          id: "filters",
          title: "Search by field",
          blocks: [
            "Write a field, a colon and a value, with no space between them. **Advanced filters** in Spectrum & Quality and **Filters** in Track Hub offer the same fields as a form.",
            {
              table: {
                head: ["Type", "To find"],
                rows: [
                  ["`artist:tessel`", "Tracks by that artist. Also `title:` and `album:`"],
                  ["`format:flac`", "One kind of file"],
                  ["`status:pending`", "Tracks not analyzed yet. `status:analyzed` finds the others"],
                  ["`quality:lossless`", "Genuine files, high-quality MP3s included"],
                  ["`quality:fake`", "Every suspected transcode"],
                  ["`quality:uncertain`", "Tracks with the Uncertain verdict"],
                  ["`quality:clipped`", "Tracks with clipping"],
                  ["`bitrate:320`", "An exact bitrate, in kbps"],
                  ["`score:>70`", "A score above 70"],
                  ["`cutoff:<16000`", "Sound that stops below 16 kHz. The value is in Hz"],
                  ["`peak:>-0.1`", "Peaks above −0.1 dBFS"],
                ],
              },
            },
          ],
        },
        {
          id: "combine",
          title: "Combine them",
          blocks: [
            {
              list: [
                "Separate values with a comma for either one: `format:flac,wav`",
                "Add another field to narrow the list: `artist:tessel quality:lossless`",
                "Use a dash for a range: `bitrate:192-320`",
                "Use >, >=, < or <= for a limit: `score:>=85`",
              ],
            },
          ],
        },
      ],
    },

    settings: {
      title: "Settings",
      summary: "What each option in the Settings screen does.",
      sections: [
        {
          id: "options",
          title: "The options",
          blocks: [
            {
              table: {
                head: ["Option", "What it does"],
                rows: [
                  ["**Application Language**", "English or Brazilian Portuguese"],
                  ["**Appearance**", "Light, dark, or the same as your system"],
                  ["**Sidebar**", "Full names, or a slim bar with icons only"],
                  ["**Base Music Folder**", "The folder every tool works in"],
                  ["**Use Track Hub**", "Puts [Track Hub](/documentation/track-hub/) in place of the four separate tools"],
                  ["**Track sections**", "Turns [sections and suggested cues](/documentation/track-sections/) on or off"],
                  ["**Account & License**", "Your plan, this device and signing out"],
                  ["**Audio Engine Diagnostics**", "Shows whether FFmpeg, the audio engine that comes with the app, is working"],
                ],
              },
            },
            { note: "Changing the **Base Music Folder** stops whatever is running in the old one. Each folder keeps its own analyses and playlists, so they are back when you return to it." },
          ],
        },
        {
          id: "diagnostics",
          title: "Export diagnostics",
          blocks: [
            "If something goes wrong, this file helps us find out why.",
            {
              steps: [
                "Open **Settings** and choose **Export diagnostics**.",
                "Choose where to save the .zip file.",
                "Send it to [beat.encoder@gmail.com](mailto:beat.encoder@gmail.com) and tell us what happened.",
              ],
            },
            "Passwords and sign-in details in the usual forms are removed. File names and folder paths stay in the file, so look inside first if that matters to you.",
          ],
        },
      ],
    },

    plans: {
      title: "Plans & account",
      summary: "What is free, what is in Pro, and how your license works.",
      sections: [
        {
          id: "compare",
          title: "Free and Pro",
          blocks: [
            {
              table: {
                head: ["Feature", "Free", "Pro"],
                rows: [
                  ["Scan and preview", "Unlimited", "Unlimited"],
                  ["Library Organizer", "1,000 files in total", "Unlimited"],
                  ["Tag Fixer", "1,000 files in total", "Unlimited"],
                  ["Move VAs to Artists, group multi-artist tags", "—", "Included"],
                  ["Spectrum & Quality", "Unlimited, results are temporary", "Unlimited, results are saved"],
                  ["Track sections and suggested cues", "Names only", "Included"],
                  ["Volume Normalizer", "—", "Included"],
                  ["Playlists and compatible tracks", "Included", "Included"],
                  ["Playing a playlist through", "One track after the other", "Mixed"],
                  ["Transitions", "—", "Included"],
                  ["Syncs and M3U8 exports", "10 in total", "Unlimited"],
                  ["Computers", "One at a time", "Up to 3"],
                ],
              },
            },
            "To see how much you have used, open **Settings**, then **Account & License**, and choose **View usage**. Prices are on the [pricing page](/pricing/).",
          ],
        },
        {
          id: "upgrade",
          title: "Upgrade to Pro",
          blocks: [
            {
              steps: [
                "Go to the [pricing page](/pricing/), or choose **Buy Pro** in **Settings**.",
                "Pay with the same email as your Beat Encoder account.",
                "In the app, open **Settings** and choose **Refresh license status**. The license can take a few minutes to arrive.",
              ],
            },
            "Pro is one payment, with no subscription. It covers the current major version with 12 months of updates, and that version keeps working after that. You can ask for a [refund](/refunds/) within 14 days.",
          ],
        },
        {
          id: "computers",
          title: "Move to another computer",
          blocks: [
            {
              list: [
                "On Pro, sign in on the new computer and choose **Activate this device**. If three are already in use, open **Settings** on one that you no longer need and choose **Deactivate this device**.",
                "On the free plan, sign in on the new computer and the account moves there. After a move, you have to wait 3 days before you can move it again.",
              ],
            },
          ],
        },
        {
          id: "offline",
          title: "Work offline",
          blocks: ["The app works without internet, but checks your account now and then. Free accounts have to connect at least every 7 days, and also to move files or write tags. Pro keeps working for 28 days between checks."],
        },
      ],
    },

    troubleshooting: {
      title: "Troubleshooting",
      summary: "Answers to common problems.",
      sections: [
        {
          id: "wont-open",
          title: "The app won't open the first time",
          blocks: ["Your system is probably warning you about an app it doesn't know. See how to open it [on a Mac](/documentation/install/#mac) or [on Windows](/documentation/install/#windows)."],
        },
        {
          id: "pro-missing",
          title: "I bought Pro, but the app says Free",
          blocks: [
            {
              steps: [
                "In **Settings**, check that **Signed in as** shows the email you used at checkout. If it doesn't, sign out and sign in with that one.",
                "Choose **Refresh license status**.",
                "Still Free after a few minutes? [Write to us](mailto:beat.encoder@gmail.com) with your order number.",
              ],
            },
          ],
        },
        {
          id: "another-device",
          title: "It says I'm signed in on another device",
          blocks: ["Free accounts work on one computer at a time. Choose **Use it on this device** to move the account here. If you moved it recently, the message shows the date when you can move it again."],
        },
        {
          id: "tracks-missing",
          title: "Some of my tracks don't show up",
          blocks: [
            {
              list: [
                "Check that they are inside the **Base Music Folder** shown in **Settings**.",
                "Choose **Sync & Scan Library** in **Spectrum & Quality**.",
                "Clear the search and the filters.",
                "Check the format: the app reads FLAC, MP3, AIFF, WAV and M4A.",
              ],
            },
          ],
        },
        {
          id: "analysis-gone",
          title: "My analyses disappeared",
          blocks: ["On the free plan, results are temporary. On Pro they are saved, but a track has to be analyzed again if another program changed its file, for example by editing its tags."],
        },
        {
          id: "library-not-found",
          title: "Mix Studio can't find my DJ Library",
          blocks: ["Open your DJ software once on this computer, close it, and choose **Refresh** in **Mix Studio**. If your software isn't supported, you can still build playlists in the app and [export them as M3U8](/documentation/export-m3u8/)."],
        },
        {
          id: "no-transition",
          title: "A transition can't be played",
          blocks: ["Both tracks need a beat grid and a waveform from your DJ software. The app says which track is missing something. Add that track to your DJ Library, analyze it there, then choose **Refresh**."],
        },
        {
          id: "no-mix",
          title: "A playlist plays without mixing",
          blocks: ["Look at the player: after **no mix** it gives the reason. Mixing is part of Pro and needs both tracks analyzed in your DJ software. See [what each reason means](/documentation/playlists/#mix)."],
        },
        {
          id: "file-in-use",
          title: "Tags or volume can't be written",
          blocks: ["Another program is probably using the file. Stop it in any player, close your DJ software and try again."],
        },
        {
          id: "contact",
          title: "Something else",
          blocks: ["Write to [beat.encoder@gmail.com](mailto:beat.encoder@gmail.com). Tell us what you were doing, and attach the file from [Export diagnostics](/documentation/settings/#diagnostics)."],
        },
      ],
    },
  },
};

export default content;
