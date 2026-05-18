// Create a variable called radio and assign as its value an object literal
let radio = {};
// Give it a property called stations and make the value an array of station objects (at least 2)
radio.calledStations = [{ name: '106.7 FM (Lite FM)' }, {name: '102.7 FM (NEW 102.7)' }, { name: '100.3 FM (Z100)'}];
// Give each station object a property called name and songs. 
// Name should be a string and songs should be an array of song objects (at least 3).
radio.calledStations.forEach(station => station.songs = []);
// Song objects should have two properties: title and artist
const songs = [
    [
        {
            artist: 'The Chemical Brothers',
            title: 'Go'
        },
        {
            artist: 'The Weekend',
            title: 'Starboy'
        },
        {
            artist: 'The Weekend',
            title: 'Blinding Lights'
        }
    ],
    [
        {
            artist: 'Kendrick Lamar',
            title: 'Money Trees'
        },
        {
            artist: 'Drake',
            title: 'One Dance'
        },
        {
            artist: 'Post Malone',
            title: 'rockstar'
        }
    ],
    [
        {
            artist: 'Sabrina Carpenter',
            title: 'Please Please Please'
        },
        {
            artist: 'Billie Eilish',
            title: 'BIRDS OF A FEATHER'
        },
        {
            artist: 'Bad Bunny',
            title: 'DtMF'
        }
    ]
]

radio.calledStations.forEach((station, i) => {
    station.songs =[...songs[i]];
})
// Create a method on your radio object that changes the station randomly (look into Math.random and Math.floor)
// When the station is changed, pick a song from that station. 
// Example: console.log("Now Playing:" + song.title + " by " + song.artist)
console.log(radio.calledStations[0].songs[0])
