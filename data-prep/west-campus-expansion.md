# West Campus expansion

The playable map extends north to West 29th Street and west past North Lamar Boulevard. The historical terrain and street coordinates remain fixed in the existing area. The location sources for the expansion are:

- [City of Austin Building Footprints 2023](https://maps.austintexas.gov/arcgis/rest/services/Shared/PlanimetricsSurvey_1/MapServer/0), including surveyed height in feet.
- [Austin address points](https://maps.austintexas.gov/gis/rest/PublicSafetySharedServices/SharedLocationFeatures/MapServer/0), used for the coverage audit.
- [OpenStreetMap](https://www.openstreetmap.org/copyright), used for street centerlines, walkways, building names and business locations.
- [USGS 3DEP](https://elevation.nationalmap.gov/arcgis/rest/services/3DEPElevation/ImageServer), used for the expanded terrain. A 36 m transition outside the old bounds aligns its vertical datum to the old terrain. Street asphalt follows OSM geometry. Other ground materials in the extension are approximations.

## Fuel and storefront references

| Place | Reference | Simulator details | Footprint evidence |
|---|---|---|
| 7-Eleven, 2600 Guadalupe | [Store locator](https://www.7-eleven.com/locations/tx/austin/2600-guadalupe-16996), [Austin Water permit](https://services.austintexas.gov/water/weirs/index.cfm?fuseaction=report.publicIUPermittee), [Austin 2025 aerial](https://maps.austintexas.gov/image/rest/services/AerialMosaics/Aerials2025/ImageServer) and [KartaView street photograph, 28 Nov 2018](https://kartaview.org/details/1310825/108) | Matched the store and open canopy to separate City footprints. Added the photographed stripe order and roadside sign, the aerial parking positions, and a walking approach. Full store façade, pump hardware and sign details may have changed since the photograph. | 655200:aerial,571275:street-photo |
| Foodie’s Corner / Shell, 2400 Rio Grande | [Foodie’s location](https://foodiescorner.com/), [Shell station](https://find.shell.com/us/fuel/10089464-2400-rio-grande-st/en_US) and [neighboring property’s street photograph](https://www.unionon24th.com/austin/union-on-24th/photos/) | Convenience storefront facing West 24th, with the separate red and yellow two-pump canopy on City footprint 568345, open beneath the canopy | 464834:storefront-photo, 568345:aerial |
| Chevron / Star Stop 74, 2819 Guadalupe | [Austin Transit Partnership environmental record](https://www.atptx.org/wp-content/uploads/2021/01/Appendix_E8_Attachments_January2025_Part1.pdf) | Shopfront on City footprint 698307, angled canopy and four pumps | 698307:storefront-photo |
| Montage Apartments, 2812 Rio Grande | [Property manager](https://www.westsidegroup.com/montage-apartments), [exterior match](https://www.zumper.com/apartment-buildings/p67943/montage-apartments-west-campus-west-university-austin-tx) | White base, dark siding, narrow windows | 465964:street-photo |
| The Venue, 2815 Guadalupe | [Retail property flyer](https://www.weitzmangroup.com/files/pdf/The-Venue%281579%29.pdf) and [property photo gallery](https://www.venueonguadalupe.com/gallery/) | Rebuilt the white and blue-gray upper bays, ribbed retail fascia and open pool deck. Window spacing and deck height are approximate. | 466306:street-photo |
| Rio Grande Square, 2800 Rio Grande | [Address-matched photographs](https://www.apartments.com/rio-grande-square-apartments-austin-tx/fl0e78s/) | Blue siding, stone base and dark gallery railing | 466716:street-photo |

The [World Imagery service](https://server.arcgisonline.com/ArcGIS/rest/services/World_Imagery/MapServer) supplied an aerial reference for the angle and separation of the two fuel canopies. Pumps and finishes are original geometry. Locations that changed tenants were reviewed individually. The old Ken’s Donuts and Trudy’s listings are suppressed in the current map. [Ken’s closure](https://austin.eater.com/venue/17717/ken-s-donuts) · [Former Trudy’s property](https://www.blacksbbq.com/resources/press/austin-food-magazine-features-blacks-bbqs-new-location)

## Building audit

The audit matches City footprint polygons to model footprints by area overlap. Several City records group multiple connected buildings. Address points within 3 m of a polygon are included. An address match establishes location, not a visual match. Low-overlap rows require a geometry or current-site check before replacing an existing building. City survey interior rings, confirmed against the 2025 aerial, restore the open courtyards at Axis West Campus, Waterford Condominiums, Pease Parkside at 1300 W 24th, and Star West at 2408 Longview. The update script retains the existing exterior footprint outlines.

## Regenerating

Run `python data-prep/extend-west-campus.py ORIGINAL SOURCES OUTPUT` with Python 3.11+, NumPy, SciPy, Pillow and Shapely 2.1+. Supply the original `campus.json`, `mask.webp`, and `tone.jpg` at `ORIGINAL`. Place these downloaded survey extracts in `SOURCES`:

- `austin-footprints.json` from the City layer’s GeoJSON query with envelope `-97.7536,30.2830,-97.7405,30.2993`, spatial reference 4326, and `OBJECTID,MAX_HEIGHT,ELEVATION,BASE_ELEVATION`.
- `osm.xml` from the OpenStreetMap API 0.6 map endpoint, bbox `-97.7536,30.2914,-97.7405,30.2991`.
- `osm-west.xml` from the same endpoint, bbox `-97.7536,30.2867,-97.7509,30.2922`.
- `north.tif` and `west.tif` floating-point TIFF exports from USGS 3DEP with WGS84 input and output. The local extents are `(-1270, -1400, 1250, -630)` and `(-1270, -690, -1160, 1580)`; the raster sizes are `1261 × 386` and `56 × 1136`. Coordinates use the latitude and longitude origin in the script. TIFF georeferencing is read from its scale and tie point.

The first expansion outputs bounds `x [-1270, 1250]` and `z [-1400, 1580]`. The current playable bounds start at `x = -1360` after the North Lamar addition.

### North Lamar addition

Run `python data-prep/extend-north-lamar.py ORIGINAL SOURCES OUTPUT` after applying the West Campus site updates to the first expansion. The script retains the original elevation samples and adds a 90 m strip. Use the original `campus.json`, `mask.webp`, `mask-preview.webp` and `tone.jpg` as input and copy the four generated files to the project root. Supply the City footprint export above, an `osm.xml` extract for `-97.75375,30.28265,-97.75155,30.29085`, and `west.tif`. Prepare the TIFF as a GeoTIFF of 2 m elevation samples in the local coordinate system described above with WGS84 scale and tie point. Include the entire north–south map range and approximately 30 m of overlap east of the original west edge so the elevation datums can be aligned. The elevation samples came from the USGS 1 m Central Texas data tiles x61y335, x61y336, x62y335 and x62y336. [USGS National Map data](https://www.usgs.gov/programs/national-geospatial-program/national-map)

The corridor uses the city's [West Campus boundary description](https://services.austintexas.gov/edims/document.cfm?id=277262#page=1) and [street centerlines](https://maps.austintexas.gov/gis/rest/Shared/Property/MapServer/1) to check omissions outside the earlier audit polygon. The audit includes 18 additional surveyed footprints along this edge. The addition places eight previously missing buildings and connects the Lamar road segments to the original map. Of the ten other footprints on this corridor, nine received exterior updates and the former office at 1907 North Lamar was retired after comparing the 2023 and 2025 aerials. The web build pins terrain rasters and campus data to the game bundle by content hash so a cached asset from another build cannot shift the map.

## Roof colors

The [City of Austin January 2025 orthophoto](https://maps.austintexas.gov/image/rest/services/AerialMosaics/Aerials2025/ImageServer) supplies median roof colors for 781 of 838 models in the West Campus boundary. The sampling excludes polygon edges, foliage-colored pixels and deep shadows. Models with too few usable pixels retain their existing colors. Hand-built roofs retain their modeled finishes. The simulator includes RGB values only.

Request a JPEG and its metadata from the imagery service's `exportImage` endpoint with `bbox=-97.7536,30.2828,-97.7405,30.2995`, `bboxSR=4326`, `imageSR=4326`, `size=1900,2422`, `adjustAspectRatio=false`, `format=jpg` and `f=pjson`. Run `python data-prep/sample-west-campus-roofs.py campus.json AERIAL.jpg EXPORT.json campus-colored.json`. Use the resulting map as `campus.json`.

## Additional address-matched façades

| Place | Reference | Simulator details | Footprint evidence |
|---|---|---|---|
| Legacy on Rio | [Legacy on Rio, Rhode Partners](https://www.rhodepartners.com/legacy-on-rio) | The City footprint replaces three older fragments. The model uses a dark window grid, light geometric accents and a glazed podium. | 484133:street-photo |
| Sparq on Rio | [Sparq on Rio, property gallery](https://www.sparqonrio.com/austin/sparq-on-rio/photos/) and [address-matched exterior photo](https://www.apartments.com/sparq-on-rio-austin-tx/snp8jp4/) | Vertical panels and recessed balcony bays above a parking level at 2704 Rio Grande. | 528674:street-photo |
| Rio Flats, 2822 Rio Grande | [2822 Rio Grande, Mark Hart Architecture](https://www.markhartarch.com/rio-flats/) | Dark panel walls, wide glazing and address lettering over the parking level. | 530103:street-photo |
| Delphi Condominiums | [Delphi Condominiums, 706 W 24th](https://www.apartments.com/delphi-condominiums-austin-tx/pe3lx0t/) | Pale stone and brown siding above covered parking. | 675931:street-photo |
| 2300 Leon | [Property photographs](https://www.apartments.com/2300-leon-st-austin-tx-unit-201/q98zqex/) | Warm brick and teal balcony bays. | 1329149:street-photo |
| 2302 Leon | [Property photographs](https://www.apartments.com/2302-leon-street-apartments-austin-tx/h915vx1/) | White brick and gallery windows. | 1329484:street-photo |
| Sip Pho | [Sip Pho, Magic Architecture](https://scottmagic.com/sippho) | White ribbed cladding, gabled sign and deep eave at 512 West 29th Street. | 726118:storefront-photo |
| Counter Cafe | [Counter Cafe](https://www.countercafe.com/) and [the West 29th Street storefront photograph](https://patch.com/texas/downtownaustin/coronavirus-austin-eateries-focus-delivery-curbside-pickup) | Dark lettering panel and frames with green patio seats at 603 West 29th Street. | 548758:storefront-photo |
| Friendly Rio Market | [Friendly Rio Market, Texas Exes](https://alcalde.texasexes.org/2024/02/west-campus-market-provides-venue-and-music-community) | Red market sign, pale storefront and dark window frames at Rio Grande and West 29th. | 485821:storefront-photo |
| Alienated Majesty Books | [Alienated Majesty Books, Austin Texas Book Trail](https://www.austintexasbooktrail.com/blog/alienated-majesty-books) | Green-and-red frontage, dark sign and lit windows at 613 West 29th Street. | 548758:storefront-photo |
| Cabo Bob’s | [Cabo Bob’s Rio Grande branch](https://cabobobs.com/order-online/) and [exterior photograph](https://www.postcard.inc/places/cabo-bobs-burritos-austin-s7Jo64yQ4GO) | Blue signage, copper-toned trim and side-by-side service windows at 2828 Rio Grande. | 590570:storefront-photo |
| Korman Jewel House | [The Jewel House, Korman](https://kormanjewelhouse.com/pages/the-jewel-house) and [renovation details](https://www.cpmtx.com/projects/korman-fine-jewelry-renovation-austin) | Brass-toned canopy, pale stone and showroom glazing at 2901 North Lamar. | 611739:street-photo |
| Palmetto | [Palmetto, 2110 Rio Grande](https://uptownrealtyaustin.com/communities/palmetto/) | Beige upper walls, dark parking bays and a shallow clay-colored street eave. | 726212:street-photo |
| Nueces Corner | [Nueces Corner, 2714 Nueces](https://www.gbatx.com/listings/detail/f5009e7b-753a-4b52-9879-1da29245ae01) and [historic-resource survey](https://www.atptx.org/wp-content/uploads/2021/01/Appendix_E6_Attachment_E_THC_Historic_Resources_Survey_Forms_January2025.pdf) | L-shaped gabled roof, pale stone ground floor, brown siding and balcony bays. | 486094:street-photo |
| Stones Throw | [Stones Throw, 2311 Nueces](https://www.apartments.com/2311-nueces-st-austin-tx/m8wfbxk/) | Three-story massing, beige upper walls and covered parking bays. | 550612:street-photo |
| Morgan House / UT Chabad | [Morgan House / UT Chabad, 2101 Nueces](https://www.houzz.com/photos/chabad-of-the-university-of-texas-traditional-exterior-austin-phvw-vp~61279055) | Recreated the pale yellow exterior, stacked porch, white columns and gabled porch roof. | 547838:street-photo |
| Varsity Corner | [Varsity Corner street photograph](https://blog.atmtxphoto.com/2025/03/07/varsity/), [city sign record](https://services.austintexas.gov/edims/document.cfm?id=157541) and [Wells Fargo branch locator](https://locations.wellsfargo.com/tx/austin/2402-guadalupe-st?group=Community_Bank&loc=AC07908) | Restored the vertical theater sign and lit marquee above the east-facing CVS entrance, with the bank storefront closer to West 24th on its own building face. | 591550:storefront-photo |
| 2801 Rio Grande | [2801 Rio Grande exterior](https://www.apartments.com/2801-rio-grande-st-austin-tx-unit-102/f4ceq3r/) | Brick facing, arched windows and dark balcony rails on the east side of Rio Grande. | 569534:street-photo |
| Texan Shoal Creek | [Texan Shoal Creek, 2502 Leon exterior](https://www.apartments.com/2502-leon-st-austin-tx-unit-102/j0w77v5/) | Gray stucco, darker street-level entry and small balcony bays. | 1329537:street-photo |
| Goodall-Wooten House / Hotel Ella | [Hotel Ella](https://www.hotelella.com/about) | The historic Goodall-Wooten House at 1900 Rio Grande has a columned portico. This house is distinct from the former Goodall Wooten dorm site. | 715408:street-photo |
| Texan West Campus | [Texan West Campus, 2616 Salado](https://www.umovefree.com/Apartment/texan-west-campus-apartments-austin-tx/) | Moved the façade treatment from the Legacy on Rio parcel to the matching Salado footprint and used brick, stucco, and dark balcony railings. | 654805:street-photo |
| Barranca Square | [Barranca Square, 910 W 26th](https://www.apartments.com/barranca-square-apartments-austin-tx/hw0hwf1/) | Gray stucco, recessed balconies and arches. | 677878:street-photo |

- [Alpha Delta Pi, UT chapter listing](https://studentlife.utexas.edu/sfl/chapter_orgpage.php?id=12). The former Legacy on Rio annex treatment was removed from 2620 Rio Grande so the existing sorority-house model supplies this exterior.
- [2200 Rio Grande / 700 W 22nd, Austin Historic Preservation file](https://services.austintexas.gov/edims/document.cfm?id=236799). Matched the two-story duplex to City footprint 485427 and rebuilt its brick exterior, white porch bay and hipped roof. Porch detail follows the commission photograph.
- [2204 Rio Grande, Uptown Realty exterior](https://uptownrealtyaustin.com/ut_austin_rentals/2204_rio_grande/). Rebuilt the former corner grocery on City footprint 588908 with painted blue brick, pale shutters and trim, a covered Rio Grande entry and a gray hipped roof. The model uses the 2025 aerial to check the roof's footprint. The street photograph dates to 2013.
- [Whataburger branch 992](https://locations.whataburger.com/tx/austin/2800-guadalupe-st.html) and [exterior photo gallery](https://www.restaurantji.com/tx/austin/whataburger-2/photos/). Recreated the striped roof, limestone-colored lower walls and glazed entrance on the West 28th side of the mapped footprint 718347. January 2025 aerial imagery confirms the roof stripes and the building's orientation.
- [Guadalupe Torchy's closure](https://austin.eater.com/venue/24508/torchy-s-tacos-3). Removed the stale tenant label at 2801 Guadalupe Street.
- [Villas on 26th, property photos](https://villason26.com/photos/). Added its City footprint with red-brown and gray panels.
- [Yugo Austin Rio, 620 W 24th](https://www.apartments.com/yugo-austin-rio-austin-tx/qm2w8vw/) and [Yugo Austin Nueces, former Ruckus location](https://www.rambleratx.com/resources/student-housing-apartments-closest-ut-austin/). Pale, charcoal and sage panels over ground-floor glazing.
- [Villas on Nueces exterior, contractor reference](https://stewartelectricalservice.com/villas-at-nueces). Applied warm beige upper walls and dark brown ground-floor accents. The contractor image is a rendering.

- [Avia Apartments, 1010 W 26th](https://www.gbatx.com/properties/avia-26th). Replaced the narrow OpenStreetMap footprint with City survey record 715290, cross-checked against the January 2025 orthophoto. The city footprint is separated from The Nine by about one meter at its closest point. The updated geometry restores that passage. Exterior materials are approximate.

## Audit result

The footprint audit reviewed 788 records inside the approximate Lamar, MLK, Guadalupe and 29th street boundary. Of those, 781 pair to building geometry, two pair to open fuel canopies (7-Eleven and Shell), four are confirmed demolitions and one is a confirmed relocation. The demolition count includes the former Goodall Wooten dormitory, confirmed by [the historic nomination research](https://www.houstontx.gov/planning/Commissions/hahc20250814/C_Houston-Brown-College-Rice-University-NR-SBR-Draft.pdf). Many walls still use the simulator's standard materials.

The CSV also records modeled sites on the corridor edges beyond the approximate survey polygon. Chevron and The Venue appear under Guadalupe corridor. Sip Pho, Friendly Rio Market, Korman Jewel House and West University Place appear under West 29th corridor. Chevron’s address point reads 2817 Guadalupe in the City export. The station reference lists 2819 Guadalupe, and the City footprint matches the simulator’s Chevron shop geometry. Separate columns preserve both labels.

The exterior evidence fields join the reference tables by City footprint ID. `street-photo` records a photograph of the property used to model visible exterior details. `partial-photo` covers limited or historical photography. `storefront-photo` covers the named tenant’s street frontage on a shared or larger footprint. `aerial` covers overhead imagery and `address-only` covers an identified location with approximate exterior detail. `unreviewed` means evidence has yet to be linked by footprint ID. Use the place and sources columns to inspect the match. Some reference entries remain unlinked, and a photo match covers only the aspects described in the reference table.

At Kappa Sigma, the City polygon follows the eaves of the main roof. The model uses that outline for the visible roof and the existing wall outline for ground collision, allowing players to walk below the overhang. The CSV therefore reports lower wall overlap for this site.

Run `python data-prep/audit-west-campus.py campus.json SOURCES data-prep/west-campus-footprint-audit.csv` with the City footprint export and an address export called `austin-addresses.json` in `SOURCES`. Use the same envelope and request `OBJECTID,ADDRESS,FULL_STREET_NAME,ADDRESS_TYPE` from the City address-points layer.

### Small surveyed features

The audit includes 44 City polygons under 14 m² inside the street-defined West Campus boundary. Small roofs added to the map retain the surveyed outline and height, with eaves and finishes estimated from the 2023 and 2025 aerials. The two 2718 Guadalupe records describe movable objects that changed position between the aerials. Features already represented in the parent roof or as food trailers retain those representations. The audit flags the 18 unresolved small records for more evidence.

## Construction since the 2023 survey

The [Austin construction permit dataset](https://data.austintexas.gov/Building-and-Development/Issued-Construction-Permits/3syk-w9eu) identifies newer buildings and demolitions for review. Permit status is checked alongside current address evidence before the map changes.

- [The Sinclair, 2710 Nueces](https://thesinclairut.com/gallery/). Added the approximately 3,164 m² outline from the January 2025 orthophoto. Six stories, a glazed street lobby, a raised pool courtyard and a glass roof lounge follow the property photos and [TDLR project record](https://www.tdlr.texas.gov/TABS/Projects/TABS2022016351). Footprint edges and upper heights are approximate. The neighboring 2714 Nueces condos remain a separate building.
- [Eleven03, 1103 W 24th](https://www.tdlr.texas.gov/TABS/Search/Project/TABS2025013525). Removed the office footprint after matching it to the city parcel and completed demolition permit `2024-007116 BP`. The replacement has an active shell permit `2026-127144 BP`. Its current shell geometry is pending imagery.
- [2821 Salado](https://services.austintexas.gov/edims/document.cfm?id=468873). Removed the former house and detached garage based on the completed demolition permits `2025-160543 BP` and `2025-160544 BP`, the city parcel outline and the historical aerial. The replacement house permit is active. Its current outline is pending imagery.
- [1008 West 25½](https://www.loopnet.com/Listing/1008-W-25-1-2-St-Austin-TX/24859265/). The January 2025 aerial shows both apartment buildings on parcel 206099, including the smaller footprint with no address point. [July 2026 utility caps and active demolition permit](https://data.austintexas.gov/resource/3syk-w9eu.json?%24where=permit_number%20in%28%272026-090909%20PP%27%2C%272025-046160%20BP%27%29) and a [later Bell’s Beach registration](https://www.tdlr.texas.gov/TABS/Search/Print/TABS2027004237) establish the work sequence. Keep the last mapped footprints pending confirmation that demolition took place. The replacement registration schedules work for April 2027.
- [1915 Robbins Place](https://services.austintexas.gov/edims/document.cfm?id=429851). Removed the former cottage after the final relocation permit `2024-087185 BP`. Three replacement homes have final permits `2025-031609 BP` through `2025-031611 BP`. Their outlines and exteriors are pending imagery.

After regenerating the expansion and roof colors, apply the newer and corrected footprints and retire the old ones with `python data-prep/update-west-campus-2026.py campus.json campus-2026.json` and use the resulting file as `campus.json`. The audit checks that retired structures are absent. Parcel boundaries were checked against [Austin's parcel service](https://maps.austintexas.gov/gis/rest/Shared/AppraisalDistricts/MapServer/0).
