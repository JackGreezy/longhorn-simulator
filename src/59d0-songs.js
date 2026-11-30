/* ---------- 59d0: band song data ----------
   Melodies are note strings 'name:beats' (c4 = middle C = midi 60, 'r' = rest) parsed by BANDX.seq into [beat,len,midi].
   Sources, edition years, PD reasoning, confidence and what is arranged by me: data-prep/band-songs.md.
   Runs after 59d-band.js (name order); the band builds its songs lazily on first play, so this is already defined by then. */
//<<PURE
const BANDDATA={
 /* Short hook from the Brother Martin PDF piccolo part, at sounding pitch classes. */
 neck:{bpm:132,bass:'ab2',hook:'g5:.5 g5:.5 g5:.5 g5:.5 g5:.5 g5:1.5 r:1 ab5:.333333333333 g5:.333333333333 f5:.333333333334 eb5:.5 f5:1 ab5:.5'},
 /* Short opening keyboard figure from the Musicnotes MN0191916 preview, played in A minor. */
 mobamba:{bpm:73,bass:'a2',hook:'g5:.25 f5:.25 e5:.5 d5:.5 g5:.25 f5:.25 e5:.5 d5:.5 g5:.25 f5:.25 e5:.5'},

 /* Taps: Butterfield 1862 (public domain). Notes checked two ways: the Wikimedia Commons notation image Taps.png and Taps.mid, 24 notes, C major.
    Beats are quarter notes; each 4-beat group is one bar of the written 3/4 plus its pickup. */
 taps:{key:'C',bpm:46,mel:'g4:.75 g4:.25 c5:3 g4:.75 c5:.25 e5:3 g4:.5 c5:.5 e5:1 g4:.5 c5:.5 e5:1 g4:.5 c5:.5 e5:3 c5:.5 e5:.5 g5:2 e5:1 c5:1 g4:3 g4:.75 g4:.25 c5:3'},
 /* The Star-Spangled Banner: John Stafford Smith tune c.1780, Key text 1814 (public domain). Bb major, 3/4, pickup of 1 beat then 3-beat bars.
    Pitches from the Wikimedia Commons MIDI '2 Star Spangled Banner.mid', cross-checked against the Commons score image 'The Star-Spangled Banner - 7-1.png' for the first 15 bars;
    the dotted figure in bars 5 and 13 comes from that image (the MIDI flattens it). Chords per bar are mine. */
 ssb:{key:'Bb',bpm:74,pickup:1,
  mel:'f4:.5 d4:.5 bb3:1 d4:1 f4:1 bb4:2 d5:.5 c5:.5 bb4:1 d4:1 e4:1 f4:2 f4:.5 f4:.5 d5:1.5 c5:.5 bb4:1 a4:2 g4:.5 a4:.5 bb4:1 bb4:1 f4:1 d4:1 bb3:1 f4:.5 d4:.5 bb3:1 d4:1 f4:1 bb4:2 d5:.5 c5:.5 bb4:1 d4:1 e4:1 f4:2 f4:.5 f4:.5 d5:1.5 c5:.5 bb4:1 a4:2 g4:.5 a4:.5 bb4:1 bb4:1 f4:1 d4:1 bb3:1 d5:.5 d5:.5 d5:1 eb5:1 f5:1 f5:2 eb5:.5 d5:.5 c5:1 d5:1 eb5:1 eb5:2 eb5:1 d5:1 c5:1 bb4:1 a4:2 g4:.5 a4:.5 bb4:1 d4:1 e4:1 f4:2 f4:1 bb4:1 bb4:1 bb4:.5 a4:.5 g4:1 g4:1 g4:1 c5:1 eb5:.5 d5:.5 c5:.5 bb4:.5 bb4:1 a4:1 f4:.5 f4:.5 bb4:1.5 c5:.5 d5:.5 eb5:.5 f5:2 bb4:.5 c5:.5 d5:1.5 eb5:.5 c5:1 bb4:3',
  harm:'Bb Bb F7 Bb Bb F7 Bb Bb Bb Bb F7 Bb Bb F7 Bb Bb Bb Bb Eb Eb Bb F7 F7 Bb Bb Eb F7 F7 Bb Bb F7 Bb'.split(' ')},
 /* Texas Fight (first called Texas Taps): Walter S. Hunnicutt, first played at the Thanksgiving 1923 game, words Burnett Pharr, band arrangement James E. King.
    Registered for copyright June 18, 1928 (Catalog of Copyright Entries 1928 Music, E 695256), recorded May 20, 1928 (Victor): published 1928 or earlier, so public domain in the US.
    Melody, rhythm and form are from Hunnicutt's own manuscript 'Score of the melody of Texas Fight as originally written ... 1923' (lhab.org), read by the coordinator
    (READINGS.md): Bb major, 2/4, Allegro; intro, strain A (repeat; 1st ending riff, 2nd ending Fine), strain B (repeat; endings), D.S. al Fine.
    The manuscript has no legible staff lines in the scan, so pitches are medium confidence (see data-prep/band-songs.md). Ties are merged into longer notes below. Chords are mine. */
 fight:{key:'Bb (written); sounds a whole tone lower, in Ab, for the band',tr:-2,bpm:160,
  /* strain A confirmed against a second notation (MuseScore 30822098 trumpet line, used only to verify the 1923 melody); 32 bars of 2/4, the last bar's second beat is the pickup 'f4:.75 f4:.25' for repeats */
  intro:'f4:.5 bb4:.5 f4:.25 bb4:.25 d5:.5 bb4:.25 d5:.25 f5:1.5 e5:.5 f5:.5 f#5:.5 g5:.5 g#5:.5 a5:.5 r:.5 f4:.75 f4:.25',
  A:'bb4:2 bb4:.5 r:.5 f4:.75 bb4:.25 d5:2 d5:.5 r:.5 bb4:.75 a4:.25 g4:.5 bb4:1 g4:.5 bb4:1 g4:1 f4:2 f4:.5 r:.5 f4:.75 f4:.25 '+
    'bb4:2 bb4:.5 r:.5 f4:.75 bb4:.25 d5:2 d5:.5 r:.5 bb4:.75 a4:.25 g4:.5 c5:1 b4:.5 c5:1 d5:1 c5:2 c5:.5 r:.5 bb4:.75 d5:.25 '+
    'f5:2 d5:1 bb4:1 f4:2 f4:.5 r:.5 bb4:.75 a4:.25 g4:.5 bb4:1 bb4:.5 c5:1 c#5:1 d5:2 d5:.5 f4:.25 g4:.25 a4:.25 bb4:.25 c5:.25 c#5:.25 '+
    'd5:.5 r:1.5 d5:.5 r:1 bb4:.5 c5:1 bb4:1 f4:.5 r:.5 f4:.75 f#4:.25 g4:.5 bb4:1 g4:.5 bb4:1 c5:1 bb4:2 bb4:.5 r:.5',
  Apick:'f4:.75 f4:.25',Arest:'r:1',
  B:'bb4:.5 bb4:.25 c5:.25 bb4:.5 g4:.5 f4:.5 g4:1 f4:.5 d4:.5 d4:.25 f4:.25 d4:.5 c4:.5 d4:.5 f4:1 f4:.5 bb4:.5 bb4:.25 c5:.25 bb4:.5 g4:.5 f4:.5 g4:1 bb4:.5 d5:.5 d5:.25 f5:.25 d5:.5 c5:.5',
  B1:'bb4:1 f4:1',B2:'bb4:.5 r:.5 f4:.75 f4:.25',
  /* one chord per 2/4 bar in Bb, lowered with the tune (Edim read as Gm, Bb/F as Bb) */
  chA:'Bb Bb Bb Bb Eb Eb Bb F7 Bb Bb Bb Bb C7 C7 F7 F7 Bb Bb Bb Bb Eb Gm Bb Bb Bb Bb F7 Bb Eb F7 Bb Bb'.split(' '),
  chB:'Bb Eb Bb F7 Bb Eb F7 Bb'.split(' ')},
 /* The Eyes of Texas 4th phrase ('...till Gabriel blows his horn'), G major, beats 48..64, from the Digital Tradition railroad MIDI (coordinator's READINGS.md); phrases 1-3 are EYES in 06-tune.js */
 eyes4:[[48,1.5,64],[49.5,.5,66],[50,.75,67],[50.75,.25,66],[51,.75,67],[51.75,.25,64],[52,2,62],[54,2,67],[56,1,71],[57,1,72],[58,1,71],[59,1,69],[60,4,67]],
 /* The Yellow Rose of Texas (1858): A major, 4/4, 1-beat pickup; Digital Tradition engraving and MIDI agree, FluteTunes MIDI agrees for phrases 1-3 (READINGS.md). Played in Bb (tr +1). Chords mine. */
 yellow:{key:'Bb',tr:1,bpm:116,pickup:1,
  mel:'e4:.5 d4:.5 c#4:1 e4:1 e4:1.5 e4:.5 f#4:1 e4:2 e4:.5 d4:.5 c#4:1 e4:1 a4:1.5 b4:.5 c#5:3 c#5:1 c#5:1 e4:1 e4:1.5 c#5:.5 c#5:1 b4:2 a4:1 g#4:1.5 a4:.5 b4:1 c#5:1 b4:3 e4:.5 d4:.5 c#4:1 e4:1 e4:1.5 e4:.5 f#4:1 e4:2 c#4:1 c#4:1 e4:1 a4:1.5 b4:.5 c#5:3 c#5:1 c#5:1 e4:1 e4:1.5 c#5:.5 c#5:1 b4:2 c#5:.5 b4:.5 a4:1 e4:1 c#5:1.5 b4:.5 a4:3',
  harm:'A D A A A E7 E7 E7 A D A A A E7 A A'.split(' ')},
 /* Wabash Cannonball (early version, c.1882/1904): G major, 4/4, 1-beat pickup; engraving and MIDI agree. Played in Bb (tr +3). Chords mine. */
 wabash:{key:'Bb',tr:3,bpm:112,pickup:1,
  mel:'d4:.5 d4:.5 d4:1 d4:1 g4:1.5 a4:.5 b4:1 d5:2 d5:.5 d5:.5 b4:1 b4:1 a4:1 g4:1 c4:3 e4:.5 e4:.5 d4:1 d4:1 f#4:1 a4:1 b4:1 a4:2 g4:.5 g4:.5 f#4:1 g4:1 f#4:1 e4:1 d4:3 d4:1 d4:1 d4:1 g4:1.5 a4:.5 b4:1 d5:2 c5:.5 c5:.5 b4:1 b4:1 a4:1 g4:1 c4:3 e4:.5 e4:.5 d4:1 f#4:1 a4:1.5 a4:.5 b4:1 a4:1 a4:1.5 g4:.5 f#4:1 d4:1 e4:1 f#4:1 g4:3',
  harm:'G G G C D7 G D7 G G C G C D7 G D7 G'.split(' ')},
 /* March Grandioso (Roland F. Seitz): composed 1901, band parts published 1909 (Glen Rock, Pa.): public domain. Melody, bass line and harmony as read by the coordinator at 260 dpi
    (READINGS.md, high confidence) from the printed conductor score; its layout is not used, the scoring and drums are mine. 6/8, Bb intro, trio in Eb, break strain, D.S. al Fine.
    Here one beat = one eighth note (bpm 360 = dotted quarter 120), so every bar holds 6 beats. */
 grand:{key:'Bb, trio in Eb',bpm:360,
  intro:'r:2 f3:1 eb3:2 d3:1 c3:6 r:2 eb3:1 d3:2 c3:1 bb2:6 r:1 d3:1 c3:1 bb2:1 a2:1 g2:1 f2:3 f#2:3 g2:3 a2:3 bb2:2 r:4',
  chI:'F7 F7 Bb Bb Bb Bb Gm Bb'.split(' '),
  /* trio bars 1-16; bars 17-27 repeat 1-11; then t2 = bars 28-31; then the ending bar (32a repeat, 32b Fine). a4 in bars 1, 2 and 14 is natural. */
  t1:'bb4:4 a4:1 c5:1 bb4:1 a4:1 c5:1 bb4:3 eb5:5 eb5:1 d5:1 r:1 d5:1 c5:1 r:1 c5:1 ab4:4 g4:1 bb4:1 ab4:1 g4:1 bb4:1 ab4:3 d5:5 d5:1 c5:1 r:1 c5:1 bb4:1 r:1 bb4:1 '+
     'g4:4 f#4:1 ab4:1 g4:1 f#4:1 ab4:1 g4:3 c5:6 eb4:3 f4:3 g4:6 a4:6 bb4:2 r:1 f4:2 r:1 bb3:1 bb4:1 bb4:1 bb4:1 bb4:1 bb4:1',
  t2:'eb4:3 f4:3 g4:2 bb4:1 eb5:2 c5:1 bb4:2 ab4:1 d4:2 g4:1 f4:6',
  e32a:'eb4:1 g4:1 g4:1 g4:1 g4:1 g4:1',e32b:'eb4:1 r:2 eb4:1 r:2',
  chT:'Eb Eb Eb Eb Bb7 Bb7 Bb7 Bb7 Eb Eb Ab Ab Eb F7 Bb Bb7 Eb Eb Eb Eb Bb7 Bb7 Bb7 Bb7 Eb Eb Ab Ab Eb Bb7 Bb7 Eb'.split(' '),
  brk:'g4:5 c4:.5 d4:.5 eb4:5 d4:.5 c4:.5 g4:2 d4:1 eb4:2 c4:1 g3:1 bb4:1 bb4:1 bb4:1 bb4:1 bb4:1 bb4:5 eb4:.5 f4:.5 gb4:5 f4:.5 eb4:.5 bb4:2 f4:1 gb4:2 eb4:1 bb3:1 bb4:1 bb4:1 bb4:1 bb4:1 bb4:1',
  brk2:'r:1 bb2:1 c3:1 d3:1 eb3:1 e3:1 f3:6 r:1 bb2:1 c3:1 d3:1 eb3:1 f3:1 g3:6 bb2:1 c3:1 d3:1 eb3:1 f3:1 g3:1 ab3:1 g3:1 f3:1 eb3:1 d3:1 c3:1 bb2:2 r:1 d4:3 eb4:3 f4:3'}
};
//PURE>>
