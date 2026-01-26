// This creates the playlist initiator function with the name parameter
function Playlist(name) {
  this.name = name;
  this.songs = [];
  this.currentSong = null;
}
// This is adding to the playlist prototype
Playlist.prototype.addSong = function(songTitle) {
  this.songs.push(songTitle);
};

// This is also adding to the playlist prototype
Playlist.prototype.playFirst = function() {
  if (this.songs.length > 0) {
    // the this points to a created playlist.
    this.currentSong = this.songs[0];
    console.log("Now playing:", this.currentSong);
  }
};
// This is another function that is added to the playlist
Playlist.prototype.skipSong = function() {
  if (this.songs.length > 1) {
    // This refers to a playlist instance
    this.songs.shift();
    this.currentSong = this.songs[0];
    console.log("Skipped! Now playing:", this.currentSong);
  } else {
    console.log("No more songs to skip.");
  }
};
// This function lists the songs in the playlist
Playlist.prototype.listSongs = function() {
  // this refers to a playlist instance
  console.log("Playlist:", this.name);
  console.log("Songs:", this.songs.join(", "));
};

Playlist.prototype.skipSongs = function(songSkipAmt) {
  if (this.songs.length > songSkipAmt) {
    // This refers to a playlist instance
    for(int i = 0; i > songSkipAmt; i++){
      this.songs.shift();
    }

    this.currentSong = this.songs[0];
    console.log("Skipped! Now playing:", this.currentSong);
  } else {
    console.log("No more songs to skip.");
  }
};

let myMix = new Playlist("My Chill Mix");
myMix.addSong("Lofi Study");
myMix.addSong("Chillhop Beats");
myMix.addSong("Evening Jazz");
myMix.playFirst();
myMix.skipSong();
myMix.listSongs();
// ONE potential improvement I wold make is making a song object with multiple properties like artist and duration. This would make the code much more versatile.
