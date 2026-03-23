/**
 * Base de donnees fiches techniques vehicules pour desincarceration
 * Localisation : batteries, charges pyrotechniques, reservoirs, renforts, points de coupe
 */
const RESCUE_DATABASE = {
    "PEUGEOT": {
        "208 (2012-2019)": {
            energy: ["Essence", "Diesel"],
            battery: { location: "Compartiment moteur, cote gauche", voltage: "12V", type: "Plomb" },
            airbags: {
                count: 6,
                list: ["2 frontaux (conducteur + passager)", "2 lateraux thorax avant", "2 rideaux lateraux"]
            },
            pretensioners: { count: 4, locations: "Ceintures avant (x2) + arriere extremes (x2)" },
            fuel_tank: { location: "Sous la banquette arriere, centre", capacity: "50L", material: "Plastique" },
            reinforcements: [
                "Renforts de porte dans les 4 portieres",
                "Poutre anti-intrusion portes avant et arriere",
                "Renforts de pavillon (piliers A, B, C)"
            ],
            cut_points: [
                "Pilier A : couper a 10cm au-dessus de la base",
                "Pilier B : couper au niveau de la ceinture",
                "Pilier C : couper sous le rail de pavillon",
                "Seuil de porte : renfort acier haute resistance"
            ],
            high_voltage: false,
            special_warnings: [
                "Generateurs de gaz airbag actifs jusqu'a 30s apres coupure batterie",
                "Barre anti-intrusion dans les portes - eviter de couper dans la zone mediane"
            ]
        },
        "208 II (2019+)": {
            energy: ["Essence", "Diesel", "Electrique (e-208)"],
            battery: { location: "Compartiment moteur, cote gauche (12V) / Sous plancher (HV e-208)", voltage: "12V + 400V (e-208)", type: "Plomb (12V) / Lithium-ion (HV)" },
            airbags: {
                count: 6,
                list: ["2 frontaux", "2 lateraux thorax", "2 rideaux"]
            },
            pretensioners: { count: 4, locations: "Ceintures avant (x2) + arriere extremes (x2)" },
            fuel_tank: { location: "Sous banquette arriere (thermique) / Batterie HV sous plancher (e-208)", capacity: "44L (thermique) / 50 kWh (e-208)", material: "Plastique / Module Li-ion" },
            reinforcements: [
                "Structure CMP (Plateforme Multi-Energie Commune)",
                "Renforts UHSS dans piliers A et B",
                "Barres anti-intrusion laterales",
                "Renfort de pavillon continu"
            ],
            cut_points: [
                "Pilier A : acier UHSS, ecarteurs recommandes",
                "Pilier B : couper au-dessus du point d'ancrage ceinture",
                "Pilier C : couper sous rail de pavillon",
                "ATTENTION e-208 : cables HV orange sous plancher, NE PAS COUPER le plancher"
            ],
            high_voltage: true,
            hv_cable_color: "Orange",
            hv_disconnect: "Connecteur de service orange sous capot, cote gauche",
            special_warnings: [
                "VERSION e-208 : Batterie haute tension 400V sous le plancher",
                "NE PAS percer/couper/ecraser le plancher (e-208)",
                "Cables HV orange : NE JAMAIS couper",
                "Deconnecter la 12V en premier, puis la HV",
                "Risque d'emballement thermique batterie Li-ion en cas de choc severe",
                "Attendre 5 min apres coupure batterie 12V avant intervention sur airbags"
            ]
        },
        "308 (2013-2021)": {
            energy: ["Essence", "Diesel", "Hybride rechargeable (308 PHEV)"],
            battery: { location: "Compartiment moteur, cote droit (12V) / Sous plancher arriere (HV PHEV)", voltage: "12V + 200V (PHEV)", type: "Plomb / Li-ion (PHEV)" },
            airbags: {
                count: 8,
                list: ["2 frontaux", "2 lateraux thorax", "2 rideaux", "1 genoux conducteur", "1 central"]
            },
            pretensioners: { count: 4, locations: "4 pretensionneurs de ceinture" },
            fuel_tank: { location: "Sous banquette arriere", capacity: "53L", material: "Plastique" },
            reinforcements: [
                "Plateforme EMP2",
                "Acier UHSS piliers B",
                "Barres anti-intrusion portes",
                "Longeron central renforce"
            ],
            cut_points: [
                "Pilier A : couper au-dessus de la charniere",
                "Pilier B : ecarteurs + coupe au-dessus ceinture",
                "Pilier C : sous pavillon",
                "PHEV : eviter zone sous plancher arriere"
            ],
            high_voltage: true,
            hv_cable_color: "Orange",
            hv_disconnect: "Prise de service sous capot cote passager",
            special_warnings: [
                "PHEV : batterie HV sous plancher arriere, ne pas ecraser",
                "Cables HV orange le long du tunnel central",
                "Airbag central entre les sieges avant"
            ]
        },
        "2008 (2019+)": {
            energy: ["Essence", "Diesel", "Electrique (e-2008)"],
            battery: { location: "Compartiment moteur (12V) / Sous plancher (HV e-2008)", voltage: "12V + 400V (e-2008)", type: "Plomb / Li-ion" },
            airbags: { count: 6, list: ["2 frontaux", "2 lateraux", "2 rideaux"] },
            pretensioners: { count: 4, locations: "Ceintures avant + arriere extremes" },
            fuel_tank: { location: "Sous banquette (thermique) / Batterie sous plancher (e-2008)", capacity: "44L / 50 kWh", material: "Plastique / Li-ion" },
            reinforcements: ["Plateforme CMP", "UHSS piliers A et B", "Barres anti-intrusion"],
            cut_points: ["Pilier A : UHSS", "Pilier B : couper au-dessus ceinture", "NE PAS couper plancher (e-2008)"],
            high_voltage: true,
            hv_cable_color: "Orange",
            hv_disconnect: "Connecteur orange sous capot gauche",
            special_warnings: ["e-2008 identique a e-208 : batterie HV plancher", "Cables HV orange", "Risque emballement thermique"]
        },
        "3008 (2016+)": {
            energy: ["Essence", "Diesel", "Hybride rechargeable"],
            battery: { location: "Compartiment moteur (12V) / Sous plancher arriere (HV PHEV)", voltage: "12V + 300V (PHEV)", type: "Plomb / Li-ion" },
            airbags: { count: 8, list: ["2 frontaux", "2 lateraux", "2 rideaux", "1 genoux conducteur", "1 central"] },
            pretensioners: { count: 4, locations: "4 pretensionneurs" },
            fuel_tank: { location: "Central sous plancher", capacity: "52L", material: "Plastique" },
            reinforcements: ["Plateforme EMP2", "UHSS piliers A/B", "Poutre de pavillon renforcee"],
            cut_points: ["Pilier B : ecarteurs obligatoires", "Pilier A : UHSS, difficile a couper", "PHEV : proteger zone arriere plancher"],
            high_voltage: true,
            hv_cable_color: "Orange",
            hv_disconnect: "Sous capot cote droit",
            special_warnings: ["SUV sureleve : stabiliser avant intervention", "PHEV : cables HV tunnel central + plancher arriere"]
        }
    },
    "RENAULT": {
        "Clio V (2019+)": {
            energy: ["Essence", "GPL", "Hybride (E-Tech)"],
            battery: { location: "Compartiment moteur cote gauche (12V) / Sous banquette arriere (48V E-Tech)", voltage: "12V + 48V (E-Tech) ou 230V (E-Tech Full Hybrid)", type: "Plomb / Li-ion" },
            airbags: { count: 8, list: ["2 frontaux", "2 lateraux thorax", "2 rideaux", "1 genoux conducteur", "1 central"] },
            pretensioners: { count: 4, locations: "4 pretensionneurs de ceinture" },
            fuel_tank: { location: "Sous banquette arriere, cote droit", capacity: "42L", material: "Plastique" },
            reinforcements: ["Plateforme CMF-B", "UHSS piliers A et B", "Barres anti-intrusion 4 portes"],
            cut_points: ["Pilier A : UHSS, preferer ecarteurs", "Pilier B : couper au tiers superieur", "Pilier C : sous pavillon"],
            high_voltage: true,
            hv_cable_color: "Orange",
            hv_disconnect: "Platine fusible compartiment moteur",
            special_warnings: ["E-Tech : batterie sous banquette arriere", "GPL : reservoir torique dans la roue de secours - NE PAS percer le coffre", "Airbag central entre sieges avant"]
        },
        "Captur II (2019+)": {
            energy: ["Essence", "GPL", "Hybride rechargeable (E-Tech PHEV)"],
            battery: { location: "Compartiment moteur (12V) / Sous plancher coffre (HV PHEV)", voltage: "12V + 400V (PHEV)", type: "Plomb / Li-ion" },
            airbags: { count: 7, list: ["2 frontaux", "2 lateraux", "2 rideaux", "1 genoux conducteur"] },
            pretensioners: { count: 4, locations: "Ceintures AV + AR extremes" },
            fuel_tank: { location: "Central sous plancher", capacity: "48L", material: "Plastique" },
            reinforcements: ["CMF-B", "UHSS piliers", "Barres laterales"],
            cut_points: ["Pilier B : UHSS ecarteurs", "PHEV : NE PAS couper sous coffre"],
            high_voltage: true,
            hv_cable_color: "Orange",
            hv_disconnect: "Sous capot cote gauche",
            special_warnings: ["PHEV : batterie HV sous plancher coffre", "Cables HV orange longeant le soubassement droit"]
        },
        "Megane E-Tech Electric (2022+)": {
            energy: ["Electrique"],
            battery: { location: "Sous le plancher integral (skateboard)", voltage: "400V", type: "Lithium-ion 60 kWh" },
            airbags: { count: 8, list: ["2 frontaux", "2 lateraux thorax", "2 rideaux", "1 genoux conducteur", "1 central"] },
            pretensioners: { count: 4, locations: "4 pretensionneurs" },
            fuel_tank: { location: "N/A - 100% electrique", capacity: "60 kWh", material: "Li-ion NMC" },
            reinforcements: ["Plateforme CMF-EV dediee", "Cadre batterie en aluminium", "UHSS piliers", "Protection laterale batterie"],
            cut_points: ["Pilier A : UHSS", "Pilier B : ecarteurs", "NE JAMAIS couper le plancher", "NE PAS poser le vehicule sur le flanc"],
            high_voltage: true,
            hv_cable_color: "Orange",
            hv_disconnect: "Connecteur service orange sous capot avant + coupe-circuit HV dans coffre",
            special_warnings: [
                "VEHICULE 100% ELECTRIQUE - PROCEDURE HV OBLIGATOIRE",
                "Batterie 400V sous TOUT le plancher",
                "Ne JAMAIS percer, couper ou ecraser le plancher",
                "Deconnecter 12V, puis HV, attendre 10 min",
                "Risque d'emballement thermique : refroidir avec grande quantite d'eau",
                "En cas d'immersion : ne pas toucher l'eau autour du vehicule",
                "Port de gants isolants 1000V obligatoire"
            ]
        },
        "ZOE (2012+)": {
            energy: ["Electrique"],
            battery: { location: "Sous le plancher, entre les essieux", voltage: "400V", type: "Lithium-ion 52 kWh" },
            airbags: { count: 6, list: ["2 frontaux", "2 lateraux", "2 rideaux"] },
            pretensioners: { count: 2, locations: "Ceintures avant" },
            fuel_tank: { location: "N/A", capacity: "52 kWh", material: "Li-ion" },
            reinforcements: ["Plateforme B0+ modifiee", "Cadre batterie renforce", "Barres laterales"],
            cut_points: ["Pilier B : couper au-dessus milieu", "NE PAS toucher au plancher"],
            high_voltage: true,
            hv_cable_color: "Orange",
            hv_disconnect: "Prise de service sous capot avant, cote gauche",
            special_warnings: ["100% electrique", "Batterie 400V plancher complet", "Cables HV orange le long du tunnel central", "Gants isolants 1000V obligatoires"]
        }
    },
    "CITROEN": {
        "C3 (2016+)": {
            energy: ["Essence", "Diesel"],
            battery: { location: "Compartiment moteur, cote gauche", voltage: "12V", type: "Plomb" },
            airbags: { count: 6, list: ["2 frontaux", "2 lateraux thorax", "2 rideaux"] },
            pretensioners: { count: 4, locations: "Ceintures avant + arriere extremes" },
            fuel_tank: { location: "Sous banquette arriere", capacity: "45L", material: "Plastique" },
            reinforcements: ["Plateforme CMP", "Barres anti-intrusion portes", "Renforts piliers B"],
            cut_points: ["Pilier A : couper 10cm au-dessus base", "Pilier B : au-dessus ceinture", "Pilier C : sous pavillon"],
            high_voltage: false,
            special_warnings: ["Airbags actifs 30s apres coupure batterie"]
        },
        "e-C4 / C4 (2020+)": {
            energy: ["Essence", "Diesel", "Electrique (e-C4)"],
            battery: { location: "Compartiment moteur (12V) / Sous plancher (HV e-C4)", voltage: "12V + 400V (e-C4)", type: "Plomb / Li-ion 50 kWh" },
            airbags: { count: 6, list: ["2 frontaux", "2 lateraux", "2 rideaux"] },
            pretensioners: { count: 4, locations: "4 pretensionneurs" },
            fuel_tank: { location: "Sous banquette (thermique) / Batterie plancher (e-C4)", capacity: "50L / 50 kWh", material: "Plastique / Li-ion" },
            reinforcements: ["Plateforme CMP", "UHSS piliers A/B", "Protection laterale batterie (e-C4)"],
            cut_points: ["Pilier A/B : UHSS, ecarteurs", "e-C4 : NE PAS couper plancher"],
            high_voltage: true,
            hv_cable_color: "Orange",
            hv_disconnect: "Connecteur orange sous capot gauche",
            special_warnings: ["e-C4 : procedure HV identique e-208/e-2008 (plateforme CMP)", "Cables HV orange sous plancher"]
        }
    },
    "VOLKSWAGEN": {
        "Golf VIII (2019+)": {
            energy: ["Essence", "Diesel", "Hybride (GTE/eHybrid)", "GNV"],
            battery: { location: "Compartiment moteur cote gauche (12V) / Sous banquette arriere (HV eHybrid)", voltage: "12V + 48V (MHEV) ou 400V (PHEV)", type: "Plomb / Li-ion" },
            airbags: { count: 8, list: ["2 frontaux", "2 lateraux", "2 rideaux", "1 genoux conducteur", "1 central"] },
            pretensioners: { count: 4, locations: "4 pretensionneurs pyrotechniques" },
            fuel_tank: { location: "Sous banquette arriere, cote droit", capacity: "50L", material: "Plastique" },
            reinforcements: ["Plateforme MQB Evo", "Acier UHSS 1500 MPa piliers A/B", "Barres laterales formees a chaud"],
            cut_points: ["Pilier A : UHSS, ecarteurs + lame de scie", "Pilier B : UHSS 1500 MPa - ecarteurs obligatoires", "Toit : renfort continu"],
            high_voltage: true,
            hv_cable_color: "Orange",
            hv_disconnect: "Platine fusible compartiment moteur",
            special_warnings: ["GTE/eHybrid : batterie HV sous banquette", "GNV : reservoir sous le plancher coffre - attention fuite de gaz", "Pilier B extremement resistant"]
        },
        "ID.3 / ID.4 (2020+)": {
            energy: ["Electrique"],
            battery: { location: "Sous le plancher integral (skateboard MEB)", voltage: "400V", type: "Lithium-ion 58-77 kWh" },
            airbags: { count: 8, list: ["2 frontaux", "2 lateraux", "2 rideaux", "1 genoux conducteur", "1 central"] },
            pretensioners: { count: 4, locations: "4 pretensionneurs" },
            fuel_tank: { location: "N/A - 100% electrique", capacity: "58-77 kWh", material: "Li-ion NMC" },
            reinforcements: ["Plateforme MEB dediee electrique", "Cadre batterie aluminium integre", "UHSS piliers", "Longerons lateraux batterie"],
            cut_points: ["NE JAMAIS couper le plancher", "Pilier A/B : UHSS ecarteurs", "Ne pas mettre sur le flanc"],
            high_voltage: true,
            hv_cable_color: "Orange",
            hv_disconnect: "Sous le capot avant : prise de service orange + coupe-circuit dans le coffre arriere",
            special_warnings: [
                "100% ELECTRIQUE - BATTERIE PLANCHER COMPLET",
                "Gants isolants 1000V obligatoires",
                "Deconnecter 12V puis HV, attendre 10 minutes",
                "NE JAMAIS percer/couper/comprimer le plancher",
                "Emballement thermique : noyer la batterie avec beaucoup d'eau (>10000L)",
                "ID.4 : vehicule sureleve, stabiliser imperativement"
            ]
        },
        "Polo VI (2017+)": {
            energy: ["Essence", "Diesel", "GNV"],
            battery: { location: "Compartiment moteur cote gauche", voltage: "12V", type: "Plomb" },
            airbags: { count: 6, list: ["2 frontaux", "2 lateraux", "2 rideaux"] },
            pretensioners: { count: 4, locations: "Ceintures avant + arriere" },
            fuel_tank: { location: "Sous banquette arriere droit", capacity: "40L", material: "Plastique" },
            reinforcements: ["MQB A0", "UHSS pilier B", "Barres laterales"],
            cut_points: ["Pilier B : UHSS", "Pilier A : couper au-dessus charniere"],
            high_voltage: false,
            special_warnings: ["GNV : reservoir dans le coffre, verifier fuite de gaz"]
        }
    },
    "TOYOTA": {
        "Yaris (2020+)": {
            energy: ["Essence", "Hybride"],
            battery: { location: "Compartiment moteur (12V) / Sous banquette arriere (HV hybride)", voltage: "12V + 177V (hybride)", type: "Plomb / NiMH ou Li-ion" },
            airbags: { count: 7, list: ["2 frontaux", "2 lateraux", "2 rideaux", "1 genoux conducteur"] },
            pretensioners: { count: 4, locations: "4 pretensionneurs" },
            fuel_tank: { location: "Central sous plancher", capacity: "36L", material: "Plastique" },
            reinforcements: ["Plateforme TNGA-B", "Acier haute resistance piliers", "Barres laterales"],
            cut_points: ["Pilier B : acier HR", "Hybride : ne pas couper sous banquette arriere"],
            high_voltage: true,
            hv_cable_color: "Orange",
            hv_disconnect: "Prise de service sous capot + interrupteur sous banquette arriere",
            special_warnings: ["Hybride : batterie HV sous banquette arriere", "Cables HV orange sous plancher cote droit", "Le moteur electrique peut demarrer silencieusement"]
        },
        "Corolla (2018+)": {
            energy: ["Essence", "Hybride"],
            battery: { location: "Compartiment moteur (12V) / Sous banquette arriere (HV)", voltage: "12V + 177V (hybride)", type: "Plomb / NiMH" },
            airbags: { count: 8, list: ["2 frontaux", "2 lateraux", "2 rideaux", "1 genoux conducteur", "1 central"] },
            pretensioners: { count: 4, locations: "4 pretensionneurs" },
            fuel_tank: { location: "Sous plancher central", capacity: "43L", material: "Plastique" },
            reinforcements: ["TNGA-C", "UHSS piliers A/B", "Barres laterales renforcees"],
            cut_points: ["Pilier B : UHSS ecarteurs", "NE PAS couper zone sous banquette (hybride)"],
            high_voltage: true,
            hv_cable_color: "Orange",
            hv_disconnect: "Sous capot + prise service banquette arriere",
            special_warnings: ["Hybride : attention demarrage silencieux moteur electrique", "Toujours mettre le selecteur sur P et couper le contact", "Batterie NiMH sous banquette"]
        }
    },
    "TESLA": {
        "Model 3 (2017+)": {
            energy: ["Electrique"],
            battery: { location: "Sous le plancher complet (skateboard)", voltage: "350-400V", type: "Lithium-ion 60-82 kWh" },
            airbags: { count: 8, list: ["2 frontaux", "2 lateraux", "2 rideaux", "1 genoux conducteur", "1 central"] },
            pretensioners: { count: 4, locations: "4 pretensionneurs pyrotechniques" },
            fuel_tank: { location: "N/A - 100% electrique", capacity: "60-82 kWh", material: "Li-ion NCA / LFP" },
            reinforcements: ["Caisse en aluminium et acier", "Barre laterale en aluminium extrude", "Piliers B en acier bore", "Protection batterie en acier sous plancher"],
            cut_points: [
                "Pilier A : aluminium, coupable aux cisailles",
                "Pilier B : acier bore UHSS - ecarteurs obligatoires",
                "NE JAMAIS couper le plancher (batterie immediatement dessous)",
                "NE PAS poser a plat sur un flanc"
            ],
            high_voltage: true,
            hv_cable_color: "Orange",
            hv_disconnect: "Coupe-circuit pyrotechnique : prise service sous le coffre arriere (trappe gauche). Pas de prise sous capot avant.",
            special_warnings: [
                "VEHICULE 100% ELECTRIQUE 400V",
                "Poignees de porte retractables : utiliser l'acces d'urgence (languette derriere le cache)",
                "AUCUN bruit moteur meme en marche - verifier position P",
                "Batterie : risque d'emballement thermique prolonge (peut reprendre feu plusieurs heures/jours apres)",
                "Extinction : eau en grande quantite (>10 000L), immerger si possible",
                "Gants isolants 1000V + ARI obligatoires",
                "Pilier B tres dur - prevoir ecarteurs puissants",
                "12V dans le coffre avant (frunk), sous le plancher"
            ]
        },
        "Model Y (2020+)": {
            energy: ["Electrique"],
            battery: { location: "Sous le plancher complet", voltage: "350-400V", type: "Lithium-ion 60-82 kWh" },
            airbags: { count: 8, list: ["2 frontaux", "2 lateraux", "2 rideaux", "1 genoux", "1 central"] },
            pretensioners: { count: 4, locations: "4 pretensionneurs" },
            fuel_tank: { location: "N/A", capacity: "60-82 kWh", material: "Li-ion" },
            reinforcements: ["Mega-casting arriere aluminium", "Pilier B acier bore", "Protection batterie"],
            cut_points: ["Pilier B : acier bore UHSS", "NE JAMAIS couper plancher", "Arriere : mega-casting aluminium"],
            high_voltage: true,
            hv_cable_color: "Orange",
            hv_disconnect: "Coupe-circuit sous coffre arriere gauche",
            special_warnings: [
                "Identique Model 3 + mega-casting arriere",
                "SUV : stabiliser imperativement",
                "Poignees retractables",
                "Emballement thermique : eau massive"
            ]
        }
    },
    "BMW": {
        "Serie 3 G20 (2018+)": {
            energy: ["Essence", "Diesel", "Hybride rechargeable (330e)"],
            battery: { location: "Coffre cote droit (12V) / Sous banquette arriere (HV 330e)", voltage: "12V + 350V (330e)", type: "AGM / Li-ion" },
            airbags: { count: 8, list: ["2 frontaux", "2 lateraux", "2 rideaux", "1 genoux conducteur", "1 central"] },
            pretensioners: { count: 4, locations: "4 pretensionneurs" },
            fuel_tank: { location: "Central sous plancher", capacity: "59L (40L 330e)", material: "Plastique" },
            reinforcements: ["CLAR platform", "UHSS multi-materiaux", "Fibre de carbone cellule passager"],
            cut_points: ["Pilier B : UHSS + carbone", "Attention : la 12V est dans le coffre, pas le moteur"],
            high_voltage: true,
            hv_cable_color: "Orange",
            hv_disconnect: "Prise de service dans le compartiment moteur cote gauche",
            special_warnings: ["330e : batterie HV sous banquette", "12V dans le coffre (penser a y acceder)", "Structure multi-materiaux : adapter les outils"]
        },
        "iX3 / i4 / iX (2021+)": {
            energy: ["Electrique"],
            battery: { location: "Sous plancher integral", voltage: "400V", type: "Li-ion 70-105 kWh" },
            airbags: { count: 8, list: ["2 frontaux", "2 lateraux", "2 rideaux", "1 genoux", "1 central"] },
            pretensioners: { count: 4, locations: "4 pretensionneurs" },
            fuel_tank: { location: "N/A", capacity: "70-105 kWh", material: "Li-ion" },
            reinforcements: ["Structure hybride alu/acier/carbone", "Protection batterie integree"],
            cut_points: ["NE JAMAIS couper le plancher", "Pilier B : multi-materiaux, ecarteurs"],
            high_voltage: true,
            hv_cable_color: "Orange",
            hv_disconnect: "Compartiment moteur + coffre arriere (double coupure)",
            special_warnings: [
                "100% electrique 400V",
                "Double coupure HV necessaire (avant + arriere)",
                "Gants isolants 1000V",
                "Emballement thermique : eau massive",
                "iX : SUV lourd (>2.5t), stabilisation renforcee"
            ]
        }
    },
    "MERCEDES": {
        "Classe A W177 (2018+)": {
            energy: ["Essence", "Diesel", "Hybride rechargeable (A250e)"],
            battery: { location: "Compartiment moteur (12V) / Sous plancher coffre (HV A250e)", voltage: "12V + 400V (A250e)", type: "Plomb / Li-ion" },
            airbags: { count: 7, list: ["2 frontaux", "2 lateraux", "2 rideaux", "1 genoux conducteur"] },
            pretensioners: { count: 4, locations: "4 pretensionneurs + limiteurs d'effort" },
            fuel_tank: { location: "Central sous plancher", capacity: "43L", material: "Plastique" },
            reinforcements: ["MFA2", "UHSS piliers", "Barres laterales"],
            cut_points: ["Pilier B : UHSS", "A250e : proteger zone plancher coffre"],
            high_voltage: true,
            hv_cable_color: "Orange",
            hv_disconnect: "Prise service compartiment moteur gauche",
            special_warnings: ["A250e : batterie HV sous coffre arriere", "Cables HV orange cote droit du vehicule"]
        },
        "EQA / EQB (2021+)": {
            energy: ["Electrique"],
            battery: { location: "Sous plancher integral", voltage: "400V", type: "Li-ion 66-70 kWh" },
            airbags: { count: 7, list: ["2 frontaux", "2 lateraux", "2 rideaux", "1 genoux"] },
            pretensioners: { count: 4, locations: "4 pretensionneurs" },
            fuel_tank: { location: "N/A", capacity: "66-70 kWh", material: "Li-ion NMC" },
            reinforcements: ["MFA2 modifiee EV", "Cadre alu batterie", "UHSS piliers"],
            cut_points: ["NE JAMAIS couper plancher", "Pilier B : UHSS ecarteurs"],
            high_voltage: true,
            hv_cable_color: "Orange",
            hv_disconnect: "Sous capot avant + coffre",
            special_warnings: ["100% electrique 400V", "Gants 1000V", "Ne pas mettre sur le flanc", "Eau massive en cas d'incendie batterie"]
        }
    }
};
