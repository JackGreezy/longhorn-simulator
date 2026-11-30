/* OpenStreetMap website and address tags matched by venue name and position. */
const DIR_PLACE_LINKS={
  "Almetris Duren Hall@-119.9,-602.4": [
    "",
    "2624 Whitis Avenue"
  ],
  "In-N-Out Burger@-216.4,-677.8": [
    "https://locations.in-n-out.com/319",
    "2700 Guadalupe Street"
  ],
  "Avia Apartments@-912.4,-568": [
    "",
    "1010 West 26th Street"
  ],
  "Sip Pho@-282.3,-1032.7": [
    "https://www.sippho.com/",
    "512 W;512 West 29th Street"
  ],
  "Counter Cafe@-372.8,-1027.3": [
    "https://www.countercafe.com/",
    "603 West 29th Street"
  ],
  "Cabo Bob's@-453.9,-1066.3": [
    "https://cabobobs.com/",
    "2828 Rio Grande Street"
  ],
  "Pavement@-295.3,-1146.9": [
    "",
    "2932 Guadalupe Street"
  ],
  "Alienated Majesty Books@-406.6,-1031.9": [
    "https://www.alienatedmajestybooks.com/",
    "613 West 29th Street"
  ],
  "Hopfields@-155.2,-1383.7": [
    "",
    "3110 Guadalupe Street"
  ],
  "Black's BBQ@-184.9,-1374.9": [
    "",
    "3110 Guadalupe Street"
  ],
  "Junior's Beer & Wine@-497.7,-1094.2": [
    "https://www.juniorsbeer.com/",
    "705 West 29th Street"
  ],
  "Jodie's Coiffures@-456.6,-1053": [
    "",
    "2826 Rio Grande Street"
  ],
  "Via 313 Pizza@-195.5,-1304.6": [
    "",
    "3016 Guadalupe Street"
  ],
  "Chēba Hut Toasted Subs@-209.2,-1312.8": [
    "",
    "3016 Guadalupe Street"
  ],
  "Dirty Dog@-206.7,-1283": [
    "",
    "3016 Guadalupe Street"
  ],
  "Relax Nails & Spa@-209.2,-1278.1": [
    "",
    "3016 Guadalupe Street"
  ],
  "Smooshine Hair Salon@-218.7,-1257.6": [
    "",
    "3016 Guadalupe Street"
  ],
  "Never Knew@-234.8,-1227.7": [
    "",
    "3016 Guadalupe Street"
  ],
  "Halal Bros@-211.2,-708.9": [
    "https://thehalalbros.com/halalbros-dm8oc9",
    "2712 Guadalupe St"
  ],
  "Dooby's Smoking Depot@-417.1,-1032.6": [
    "https://www.ismokedoobys.com/",
    "617 West 29th Street"
  ],
  "Li'l Nonna's@-218,-1047.2": [
    "https://www.lilnonnas.com",
    "2908 Fruth Street"
  ],
  "Friendly Rio Market@-400.6,-1106.2": [
    "",
    "620 West 29th Street"
  ],
  "Whataburger@-266.3,-815.8": [
    "https://locations.whataburger.com/tx/austin/2800-guadalupe-st.html",
    "2800 Guadalupe Street"
  ],
  "Salsa Limón@-218.3,-1165.9": [
    "",
    "3001 Guadalupe Street"
  ],
  "The Jewel House by KORMAN@-820.3,-1340.2": [
    "",
    "2901 North Lamar Boulevard"
  ],
  "Bikkle@-197.3,-1214.1": [
    "https://eatbikkle.com/",
    "3023 Guadalupe Street"
  ],
  "29th Street Ballroom@-256.3,-1022.1": [
    "",
    "2906 Fruth Street"
  ],
  "Tweedy's Bar@-225.6,-1045.4": [
    "",
    "2908 Fruth Street"
  ],
  "Out of the Closet@-246.7,-1108.5": [
    "https://outofthecloset.org/locations/austin-thrift-store/",
    "2927 Guadalupe Street"
  ],
  "Dirty Martin's@-283.4,-877.4": [
    "https://www.dirtymartins.com/",
    "2810 Guadalupe Street"
  ],
  "Vape City@-188,-1220.8": [
    "",
    "3025 Guadalupe Street"
  ],
  "Thai Kitchen@-217.2,-1178.4": [
    "https://thaikitchentx.com/",
    "3009 Guadalupe Street"
  ],
  "Buffalo Exchange@-335.4,-1082": [
    "https://buffaloexchange.com/location/guadalupe-austin/",
    "2904 Guadalupe Street"
  ],
  "JuiceLand@-354.9,-1003.3": [
    "https://www.juiceland.com/locations/29th-guadalupe/",
    ""
  ]
};

/* Operator pages and published addresses take priority over community map tags. */
const DIR_OFFICIAL={
  'möge tee':['https://www.mogeteeusa.com/store-locations-1/tx','2000 Guadalupe St','Bubble tea shop at the corner of Guadalupe Street and West Martin Luther King Jr. Boulevard.'],
  'k-bop':['https://www.kbopaustin.com/','2002 Guadalupe St, Suite B','Korean restaurant on the Drag serving kimbap, rice bowls, stews and tea.'],
  'moontower':['https://moontoweratx.com/','2204 San Antonio St'],
  'inspire on 22nd':['https://inspire22nd.com/','2200 Nueces St'],
  '21 rio':['https://www.21rio.com/','2101 Rio Grande St'],
  'posse east':['https://www.posseeast.com/','2900 Duval St','Sports bar just across Duval Street from campus, serving burgers, sandwiches and Tex-Mex.'],
  'taco joint':['https://austintacojoint.com/','2809 San Jacinto Blvd','Campus location of the Austin taco shop, north of the engineering buildings.'],
  'medici roasting':['https://mediciroasting.com/pages/guadalupe','2222B Guadalupe St','Medici’s Guadalupe café is across the Drag from campus in the former Metro coffee shop.'],
  'cava':['https://cava.com/locations','2426 Guadalupe St','Mediterranean bowls and pitas on the Drag, near West 24th Street.'],
  "raising cane's":['https://locations.raisingcanes.com/tx/austin/415-west-martin-luther-king-blvd','415 W Martin Luther King Jr. Blvd','Chicken fingers and a drive-through just west of Guadalupe Street.'],
  "madam mam's":['https://madammam.com/','510 W 26th St, Suite 110','The campus location serves Thai food in the GrandMarc building.'],
  'mockingbird saloon':['https://www.instagram.com/mockingbirdsaloon/','2610 Guadalupe St','Neighborhood bar on the Drag at West 26th Street.'],
  'gyro fusion':['https://gyrofusionatx.com/','2801 Guadalupe St','Mediterranean restaurant at the northwest corner of Guadalupe and West 28th Street.'],
  'clown dog bikes':['https://www.clowndogbikes.com/clown-dog-website-contact','2821 San Jacinto Blvd'],
  'the castilian':['https://www.americancampus.com/student-apartments/tx/austin/the-castilian','2323 San Antonio St'],
  '2207 leon condominiums':['https://uptownrealtyaustin.com/communities/2207_leon/','2207 Leon Street'],
  'georgian condominiums':['https://uptownrealtyaustin.com/communities/georgian/','715 West 22½ Street'],
  'hardin house':['https://www.hardinhouse.com/houses/','2206 Rio Grande Street'],
  'san gabriel square apartments':['https://www.dtiproperties.com/apartments/texas/austin/san_gabriel_square/','2212 San Gabriel Street'],
  'maverick-miller house':['https://services.austintexas.gov/edims/document.cfm?id=351905','910 Poplar Street'],
  'neill-cochran house museum':['https://www.nchmuseum.org/visit/','2310 San Gabriel Street'],
  'lucky lab coffee':['https://www.luckylabcoffee.com/locations','2421 San Antonio Street'],
  'lucky lab coffee at gates dell complex':['https://www.luckylabcoffee.com/locations','2317 Speedway'],
  'hill house':['https://www.hillhouseaustin.org/','2104 Nueces Street'],
  'property management of texas':['https://www.pmtaustin.com/','704 West 24th Street'],
  'lamar senior activity center':['https://www.austintexas.gov/parks/locations/lamar-senior-activity-center','2874 Shoal Crest Avenue'],
  'caswell tennis center':['https://www.caswelltennisatx.com/','2312 Shoal Creek Boulevard'],
  'caven lacrosse and sports center at clark field':['https://www.utrecsports.org/facilities/facility/caven-lacrosse-and-sports-center-at-clark-field','1910 San Jacinto Blvd'],
};
