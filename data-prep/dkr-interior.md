# DKR stadium references

[UT Athletics 2026 stadium map](https://s3.us-east-2.amazonaws.com/sidearm.nextgen.sites/texassports_com/documents/2026/9/1/DKR_Map_2026_5x4__1_.pdf?timestamp=20260901025305) identifies Gates 14 and 16 on the north frontage and the Hall of Fame on Level 1. The exterior approach positions are aligned to the [January 2025 City of Austin aerial](https://maps.austintexas.gov/image/rest/services/AerialMosaics/Aerials2025/ImageServer). Door spacing inside the simulated gallery is approximate. The Gate 14 route through the Hall of Fame toward the field and lower bowl is documented in the [UT Athletics stadium information card](https://texaslonghorns.com/documents/download/2022/3/22/DKR_Info_Card.pdf#page=2).

The information card also provides the numbered ramp connections. It predates the 2026 gate renames, so use the [current interactive wayfinding map](https://texaslonghorns.com/sports/2026/9/2/DKRmap) for current access and cross-check each connection. The 2026 map labels former Gate 8 the Huntington Bank Gate, former Gate 25 the ShopBack Gate, and former Gate 32 the LLH Gate.

| Ramp | Stadium route in the information card |
| --- | --- |
| 1 | Northwest at former Gate 8, north food court and Levels 6 and 10 |
| 2 | Northeast at former Gate 25, north food court and Levels 5, 6 and 10 |
| 3 | Northeast at Gate 27, north and east Level 6, Levels 7 and 10 |
| 4 | Southeast at Gate 30, east Levels 7 and 10 |
| 5 | Southwest at Gate 1, west Level 11 |
| 6 | Southwest at Gate 2B |
| 7 and 8 | West interior, Levels 3 and 5 |
| 9 and 10 | Gate 7 south and north ramps. Ramp 10 connects to west Levels 7 and 10 |

## Modeled in the interior

| Item | Evidence | What is modeled |
| --- | --- | --- |
| Tower positions and radii | January 2025 City aerial and 2017 LiDAR | Five exterior towers. Ramps 1 to 4 stand in four of them at the same positions inside |
| Ramps 1 and 2 | Information card | Walkable from Level 1 to Levels 6 and 10. Ramp 2's Level 5 stop (Stark Center) has no floor in this scene |
| Ramp 3 | Information card | Walkable from Level 1 to the Level 6 and 7 band and Level 10. The scene has one floor for Levels 6 and 7 |
| Ramp 4 | Information card | Walkable from the southeast lobby to Level 7 and Level 10 |
| Numbered gates | 2026 stadium map, scaled on the field corners. The map's towers fall within 4 m of the surveyed ones | Gates 1, 2B, 3 to 7, 14, 16, 27 to 31, Huntington Bank, ShopBack and LLH, each with its own entrance and exit. Gates 1, 2B, 31 and LLH sit at the nearest point of the simplified ring |

Tower roof elevations are converted to the simulator datum using a 140.36 m offset. The resulting 59.74 m northwest and 56.94 m northeast tops agree with the bundled bowl height grid. The other three use the existing 197.3 m source elevation, outside the encoded bowl roof samples.

The turn count, pitch, landing widths and covered links are modeled, because no source gives
them. Ramps 5 to 10 are not built: the aerial does not show them and no plan or photograph
found so far fixes their layout. "South gate" is a gameplay entrance that the 2026 map does not show.
The light-roofed tower at (594.5, 127.2) is exterior only, since the card does not number it.
