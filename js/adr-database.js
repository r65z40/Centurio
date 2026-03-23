/**
 * Base de donnees ADR / N° ONU / Codes de danger Kemler
 */

// ==========================================
// CODES DE DANGER KEMLER
// ==========================================
const KEMLER_DIGITS = {
    "2": "Gaz",
    "3": "Liquide inflammable (vapeurs)",
    "4": "Solide inflammable",
    "5": "Comburant (favorise l'incendie)",
    "6": "Toxique",
    "7": "Radioactif",
    "8": "Corrosif",
    "9": "Danger de reaction violente spontanee",
    "0": "Pas de danger subsidiaire"
};

const KEMLER_CODES = {
    "20": { meaning: "Gaz asphyxiant ou non presentant pas de danger subsidiaire", water: true },
    "22": { meaning: "Gaz refrigere liquefie, asphyxiant", water: true },
    "223": { meaning: "Gaz refrigere liquefie, inflammable", water: false },
    "225": { meaning: "Gaz refrigere liquefie, comburant", water: true },
    "23": { meaning: "Gaz inflammable", water: false },
    "236": { meaning: "Gaz inflammable, toxique", water: false },
    "239": { meaning: "Gaz inflammable, pouvant produire une reaction violente spontanee", water: false },
    "25": { meaning: "Gaz comburant (favorise l'incendie)", water: true },
    "26": { meaning: "Gaz toxique", water: true },
    "263": { meaning: "Gaz toxique, inflammable", water: false },
    "265": { meaning: "Gaz toxique, comburant", water: true },
    "268": { meaning: "Gaz toxique, corrosif", water: true },
    "28": { meaning: "Gaz corrosif", water: true },
    "30": { meaning: "Liquide inflammable (point d'eclair 23-60°C)", water: false },
    "323": { meaning: "Liquide inflammable reagissant avec l'eau en degageant des gaz inflammables", water: false },
    "X323": { meaning: "Liquide inflammable reagissant dangereusement avec l'eau", water: false },
    "33": { meaning: "Liquide tres inflammable (point d'eclair < 23°C)", water: false },
    "333": { meaning: "Liquide pyrophorique", water: false },
    "X333": { meaning: "Liquide pyrophorique reagissant dangereusement avec l'eau", water: false },
    "336": { meaning: "Liquide tres inflammable, toxique", water: false },
    "338": { meaning: "Liquide tres inflammable, corrosif", water: false },
    "339": { meaning: "Liquide tres inflammable, reaction violente spontanee possible", water: false },
    "36": { meaning: "Liquide inflammable, toxique (ou donnant des vapeurs toxiques)", water: false },
    "362": { meaning: "Liquide inflammable, toxique, reagissant avec l'eau", water: false },
    "X362": { meaning: "Liquide inflammable, toxique, reagissant dangereusement avec l'eau", water: false },
    "368": { meaning: "Liquide inflammable, toxique, corrosif", water: false },
    "38": { meaning: "Liquide inflammable, corrosif", water: false },
    "382": { meaning: "Liquide inflammable, corrosif, reagissant avec l'eau", water: false },
    "X382": { meaning: "Liquide inflammable, corrosif, reagissant dangereusement avec l'eau", water: false },
    "39": { meaning: "Liquide inflammable, reaction violente spontanee possible", water: false },
    "40": { meaning: "Solide inflammable ou auto-reactif", water: true },
    "423": { meaning: "Solide reagissant avec l'eau en degageant des gaz inflammables", water: false },
    "X423": { meaning: "Solide reagissant dangereusement avec l'eau, inflammable", water: false },
    "43": { meaning: "Solide spontanement inflammable (pyrophorique)", water: false },
    "44": { meaning: "Solide inflammable, qui a une temperature elevee se trouve a l'etat fondu", water: true },
    "446": { meaning: "Solide inflammable, toxique, a l'etat fondu a temperature elevee", water: true },
    "46": { meaning: "Solide inflammable ou auto-reactif, toxique", water: true },
    "462": { meaning: "Solide toxique, reagissant avec l'eau", water: false },
    "X462": { meaning: "Solide toxique, reagissant dangereusement avec l'eau", water: false },
    "48": { meaning: "Solide inflammable ou auto-reactif, corrosif", water: true },
    "482": { meaning: "Solide corrosif, reagissant avec l'eau", water: false },
    "X482": { meaning: "Solide corrosif, reagissant dangereusement avec l'eau", water: false },
    "50": { meaning: "Matiere comburante (favorise l'incendie)", water: true },
    "539": { meaning: "Peroxyde organique inflammable", water: true },
    "55": { meaning: "Matiere tres comburante", water: true },
    "556": { meaning: "Matiere tres comburante, toxique", water: true },
    "558": { meaning: "Matiere tres comburante, corrosive", water: true },
    "559": { meaning: "Matiere tres comburante, reaction violente spontanee possible", water: true },
    "56": { meaning: "Matiere comburante, toxique", water: true },
    "568": { meaning: "Matiere comburante, toxique, corrosive", water: true },
    "58": { meaning: "Matiere comburante, corrosive", water: true },
    "59": { meaning: "Matiere comburante, reaction violente spontanee possible", water: true },
    "60": { meaning: "Matiere toxique ou faiblement toxique", water: true },
    "606": { meaning: "Matiere infectieuse", water: true },
    "623": { meaning: "Matiere toxique, liquide, reagissant avec l'eau, degageant des gaz inflammables", water: false },
    "63": { meaning: "Matiere toxique, inflammable (point d'eclair 23-60°C)", water: false },
    "638": { meaning: "Matiere toxique, inflammable, corrosive", water: false },
    "639": { meaning: "Matiere toxique, inflammable, reaction violente spontanee possible", water: false },
    "64": { meaning: "Matiere toxique, solide, inflammable ou auto-echauffante", water: true },
    "642": { meaning: "Matiere toxique, solide, reagissant avec l'eau", water: false },
    "65": { meaning: "Matiere toxique, comburante", water: true },
    "66": { meaning: "Matiere tres toxique", water: true },
    "663": { meaning: "Matiere tres toxique, inflammable", water: false },
    "664": { meaning: "Matiere tres toxique, solide, inflammable ou auto-echauffante", water: true },
    "665": { meaning: "Matiere tres toxique, comburante", water: true },
    "668": { meaning: "Matiere tres toxique, corrosive", water: true },
    "669": { meaning: "Matiere tres toxique, reaction violente spontanee possible", water: true },
    "68": { meaning: "Matiere toxique, corrosive", water: true },
    "69": { meaning: "Matiere toxique, reaction violente spontanee possible", water: true },
    "70": { meaning: "Matiere radioactive", water: true },
    "72": { meaning: "Gaz radioactif", water: true },
    "723": { meaning: "Gaz radioactif, inflammable", water: false },
    "73": { meaning: "Liquide radioactif, inflammable", water: false },
    "74": { meaning: "Matiere radioactive, solide, inflammable", water: true },
    "75": { meaning: "Matiere radioactive, comburante", water: true },
    "76": { meaning: "Matiere radioactive, toxique", water: true },
    "78": { meaning: "Matiere radioactive, corrosive", water: true },
    "80": { meaning: "Matiere corrosive ou faiblement corrosive", water: true },
    "X80": { meaning: "Matiere corrosive reagissant dangereusement avec l'eau", water: false },
    "823": { meaning: "Matiere corrosive, liquide, reagissant avec l'eau, degageant des gaz inflammables", water: false },
    "83": { meaning: "Matiere corrosive, inflammable", water: false },
    "X83": { meaning: "Matiere corrosive, inflammable, reagissant dangereusement avec l'eau", water: false },
    "839": { meaning: "Matiere corrosive, inflammable, reaction violente spontanee possible", water: false },
    "84": { meaning: "Matiere corrosive, solide, inflammable ou auto-echauffante", water: true },
    "842": { meaning: "Matiere corrosive, solide, reagissant avec l'eau", water: false },
    "85": { meaning: "Matiere corrosive, comburante", water: true },
    "856": { meaning: "Matiere corrosive, comburante, toxique", water: true },
    "86": { meaning: "Matiere corrosive, toxique", water: true },
    "88": { meaning: "Matiere tres corrosive", water: true },
    "X88": { meaning: "Matiere tres corrosive, reagissant dangereusement avec l'eau", water: false },
    "883": { meaning: "Matiere tres corrosive, inflammable", water: false },
    "884": { meaning: "Matiere tres corrosive, solide, inflammable ou auto-echauffante", water: true },
    "885": { meaning: "Matiere tres corrosive, comburante", water: true },
    "886": { meaning: "Matiere tres corrosive, toxique", water: true },
    "89": { meaning: "Matiere corrosive, reaction violente spontanee possible", water: true },
    "90": { meaning: "Matiere dangereuse du point de vue de l'environnement / matiere dangereuse diverse", water: true },
    "99": { meaning: "Matiere dangereuse diverse transportee a chaud", water: true }
};

// ==========================================
// CLASSES ADR
// ==========================================
const ADR_CLASSES = {
    "1": {
        name: "Matieres et objets explosibles",
        description: "Matieres et objets qui presentent un risque d'explosion en masse, de projection ou d'incendie.",
        precautions: [
            "Interdiction de fumer et de flammes nues",
            "Eviter les chocs, frottements et etincelles",
            "Perimetre de securite minimum 300m",
            "Evacuation immediate de la zone",
            "Ne pas utiliser d'eau en cas d'incendie de classe 1.1"
        ]
    },
    "2.1": {
        name: "Gaz inflammables",
        description: "Gaz qui, a 20C et a une pression de 101,3 kPa, sont inflammables en melange a 13% ou moins avec l'air.",
        precautions: [
            "Eliminer toute source d'ignition",
            "Porter un ARI (Appareil Respiratoire Isolant)",
            "Ventiler la zone",
            "Eviter les points bas (accumulation de gaz)",
            "Attention au risque d'explosion BLEVE"
        ]
    },
    "2.2": {
        name: "Gaz non inflammables, non toxiques",
        description: "Gaz comprimes, liquefies ou dissous sous pression, non inflammables et non toxiques.",
        precautions: [
            "Risque d'asphyxie en milieu confine",
            "Porter un ARI en cas de fuite importante",
            "Ventiler la zone",
            "Attention aux risques de gelure (gaz liquefie)",
            "Surveiller le taux d'oxygene"
        ]
    },
    "2.3": {
        name: "Gaz toxiques",
        description: "Gaz reconnus comme etant toxiques ou corrosifs pour les humains.",
        precautions: [
            "Porter un ARI obligatoirement",
            "Perimetre de securite large (500m minimum)",
            "Evacuer sous le vent",
            "Decontamination necessaire",
            "Appeler le CMIC/cellule mobile chimique"
        ]
    },
    "3": {
        name: "Liquides inflammables",
        description: "Liquides dont le point d'eclair est inferieur a 60C et qui sont susceptibles de s'enflammer.",
        precautions: [
            "Eliminer toute source d'ignition",
            "Empecher l'ecoulement vers les egouts",
            "Utiliser de la mousse pour extinction",
            "Porter un ARI et une tenue de protection chimique",
            "Barrage absorbant pour les eaux de ruissellement"
        ]
    },
    "4.1": {
        name: "Matieres solides inflammables",
        description: "Matieres solides facilement inflammables et matieres auto-reactives.",
        precautions: [
            "Eteindre avec de l'eau en grande quantite",
            "Eviter la dispersion de poussieres",
            "Porter un ARI",
            "Certaines matieres peuvent se decomposer violemment",
            "Ne pas utiliser de jet baton"
        ]
    },
    "4.2": {
        name: "Matieres sujettes a l'inflammation spontanee",
        description: "Matieres susceptibles de s'echauffer spontanement au contact de l'air.",
        precautions: [
            "Ne pas exposer a l'air libre",
            "Eteindre avec du sable sec ou poudre speciale",
            "Ne PAS utiliser d'eau",
            "Port de l'ARI obligatoire",
            "Maintenir sous atmosphere inerte si possible"
        ]
    },
    "4.3": {
        name: "Matieres hydroreactives",
        description: "Matieres qui, au contact de l'eau, degagent des gaz inflammables.",
        precautions: [
            "NE JAMAIS UTILISER D'EAU",
            "Eteindre avec sable sec, poudre D ou ciment",
            "Proteger de la pluie et de l'humidite",
            "Port de l'ARI obligatoire",
            "Perimetre de securite 100m minimum"
        ]
    },
    "5.1": {
        name: "Matieres comburantes",
        description: "Matieres qui, sans etre necessairement combustibles, peuvent favoriser ou provoquer la combustion d'autres matieres.",
        precautions: [
            "Eteindre avec de grandes quantites d'eau",
            "Separer des matieres combustibles",
            "Porter un ARI et tenue de protection",
            "Ne pas utiliser de mousse",
            "Risque de reaction violente avec des matieres organiques"
        ]
    },
    "5.2": {
        name: "Peroxydes organiques",
        description: "Matieres organiques contenant la structure -O-O- pouvant se decomposer de maniere explosive.",
        precautions: [
            "Refroidir abondamment a l'eau",
            "Perimetre de securite large",
            "Risque d'explosion thermique",
            "Porter un ARI et tenue anti-feu",
            "Evacuation immediate de la zone"
        ]
    },
    "6.1": {
        name: "Matieres toxiques",
        description: "Matieres dont on sait par experience ou dont on admet qu'elles peuvent presenter un danger pour la sante de l'homme.",
        precautions: [
            "Porter un ARI et tenue etanche",
            "Decontamination obligatoire",
            "Perimetre de securite 300m",
            "Empecher tout ecoulement dans le milieu naturel",
            "Appeler le centre antipoison"
        ]
    },
    "6.2": {
        name: "Matieres infectieuses",
        description: "Matieres contenant des micro-organismes viables pathogenes pour l'homme ou l'animal.",
        precautions: [
            "Porter un EPI complet avec protection biologique",
            "Decontamination stricte",
            "Isoler et confiner la zone",
            "Prevenir les autorites sanitaires (ARS)",
            "Ne pas toucher ni inhaler"
        ]
    },
    "7": {
        name: "Matieres radioactives",
        description: "Matieres contenant des radionucleides dont l'activite depasse les seuils reglementaires.",
        precautions: [
            "Perimetre de securite 500m minimum",
            "Limiter le temps d'exposition",
            "Maximiser la distance",
            "Interposer un ecran de protection",
            "Appeler la cellule NRBC et l'IRSN"
        ]
    },
    "8": {
        name: "Matieres corrosives",
        description: "Matieres qui, par action chimique, causent des lesions graves aux tissus vivants ou endommagent les materiaux.",
        precautions: [
            "Porter tenue de protection chimique etanche",
            "Rincer abondamment a l'eau en cas de contact",
            "Empecher l'ecoulement vers les egouts",
            "Neutralisation possible apres identification",
            "Ne pas melanger acides et bases"
        ]
    },
    "9": {
        name: "Matieres et objets dangereux divers",
        description: "Matieres presentant un danger non couvert par les autres classes (piles au lithium, matieres chaudes, etc.).",
        precautions: [
            "Identifier precisement la matiere",
            "Se referer a la fiche de securite",
            "Porter un EPI adapte",
            "Perimetre de securite selon la matiere",
            "Consulter le CMIC si necessaire"
        ]
    }
};

// ==========================================
// BASE ONU (+ code kemler associe)
// ==========================================
const ONU_DATABASE = {
    "1001": { name: "Acetylene dissous", class: "2.1", danger: "Gaz extremement inflammable", kemler: "239" },
    "1005": { name: "Ammoniac anhydre", class: "2.3", danger: "Gaz toxique et corrosif", kemler: "268" },
    "1011": { name: "Butane", class: "2.1", danger: "Gaz extremement inflammable", kemler: "23" },
    "1013": { name: "Dioxyde de carbone (CO2)", class: "2.2", danger: "Gaz asphyxiant sous pression", kemler: "20" },
    "1017": { name: "Chlore", class: "2.3", danger: "Gaz tres toxique, corrosif", kemler: "268" },
    "1023": { name: "Gaz de houille comprime", class: "2.3", danger: "Gaz toxique inflammable", kemler: "263" },
    "1038": { name: "Ethylene refrigere liquide", class: "2.1", danger: "Gaz inflammable, risque de gelure", kemler: "223" },
    "1049": { name: "Hydrogene comprime", class: "2.1", danger: "Gaz extremement inflammable", kemler: "23" },
    "1050": { name: "Acide chlorhydrique", class: "8", danger: "Liquide corrosif et toxique", kemler: "86" },
    "1053": { name: "Sulfure d'hydrogene (H2S)", class: "2.3", danger: "Gaz extremement toxique et inflammable", kemler: "263" },
    "1072": { name: "Oxygene comprime", class: "2.2", danger: "Comburant, risque d'incendie", kemler: "25" },
    "1073": { name: "Oxygene liquide refrigere", class: "2.2", danger: "Comburant, risque de gelure et incendie", kemler: "225" },
    "1075": { name: "GPL (Gaz de petrole liquefie)", class: "2.1", danger: "Gaz extremement inflammable, risque BLEVE", kemler: "23" },
    "1076": { name: "Phosgene", class: "2.3", danger: "Gaz extremement toxique", kemler: "668" },
    "1079": { name: "Dioxyde de soufre (SO2)", class: "2.3", danger: "Gaz toxique et corrosif", kemler: "268" },
    "1090": { name: "Acetone", class: "3", danger: "Liquide tres inflammable", kemler: "33" },
    "1114": { name: "Benzene", class: "3", danger: "Liquide inflammable, cancerogene", kemler: "33" },
    "1170": { name: "Ethanol (alcool ethylique)", class: "3", danger: "Liquide inflammable", kemler: "33" },
    "1202": { name: "Gazole / Diesel", class: "3", danger: "Liquide inflammable", kemler: "30" },
    "1203": { name: "Essence pour moteurs", class: "3", danger: "Liquide tres inflammable, vapeurs explosives", kemler: "33" },
    "1223": { name: "Kerosene", class: "3", danger: "Liquide inflammable", kemler: "30" },
    "1230": { name: "Methanol", class: "3", danger: "Liquide inflammable et toxique", kemler: "336" },
    "1267": { name: "Petrole brut", class: "3", danger: "Liquide inflammable", kemler: "33" },
    "1268": { name: "Distillats de petrole", class: "3", danger: "Liquide inflammable", kemler: "33" },
    "1294": { name: "Toluene", class: "3", danger: "Liquide inflammable", kemler: "33" },
    "1300": { name: "Essence de terebenthine", class: "3", danger: "Liquide inflammable", kemler: "30" },
    "1381": { name: "Phosphore blanc", class: "4.2", danger: "Inflammation spontanee, tres toxique", kemler: "46" },
    "1402": { name: "Carbure de calcium", class: "4.3", danger: "Degage de l'acetylene au contact de l'eau", kemler: "423" },
    "1428": { name: "Sodium", class: "4.3", danger: "Reagit violemment avec l'eau", kemler: "X423" },
    "1463": { name: "Trioxyde de chrome", class: "5.1", danger: "Comburant toxique", kemler: "56" },
    "1495": { name: "Chlorate de sodium", class: "5.1", danger: "Comburant puissant", kemler: "55" },
    "1613": { name: "Acide cyanhydrique (HCN)", class: "6.1", danger: "Liquide extremement toxique", kemler: "663" },
    "1654": { name: "Nicotine", class: "6.1", danger: "Poison violent", kemler: "66" },
    "1680": { name: "Cyanure de potassium", class: "6.1", danger: "Extremement toxique", kemler: "66" },
    "1689": { name: "Cyanure de sodium", class: "6.1", danger: "Extremement toxique", kemler: "66" },
    "1744": { name: "Brome", class: "8", danger: "Liquide corrosif et toxique", kemler: "886" },
    "1789": { name: "Acide chlorhydrique en solution", class: "8", danger: "Liquide corrosif", kemler: "80" },
    "1790": { name: "Acide fluorhydrique (HF)", class: "8", danger: "Tres corrosif et toxique, brulures graves", kemler: "886" },
    "1805": { name: "Acide phosphorique", class: "8", danger: "Liquide corrosif", kemler: "80" },
    "1823": { name: "Hydroxyde de sodium (soude)", class: "8", danger: "Solide corrosif", kemler: "80" },
    "1824": { name: "Hydroxyde de sodium en solution", class: "8", danger: "Liquide corrosif", kemler: "80" },
    "1830": { name: "Acide sulfurique", class: "8", danger: "Liquide tres corrosif", kemler: "80" },
    "1831": { name: "Acide sulfurique fumant", class: "8", danger: "Extremement corrosif, fumees toxiques", kemler: "886" },
    "1863": { name: "Carburant pour moteurs d'avion", class: "3", danger: "Liquide inflammable", kemler: "33" },
    "1869": { name: "Magnesium (copeaux)", class: "4.1", danger: "Solide inflammable", kemler: "40" },
    "1942": { name: "Nitrate d'ammonium", class: "5.1", danger: "Comburant, risque d'explosion", kemler: "59" },
    "1950": { name: "Aerosols", class: "2.1", danger: "Recipient sous pression, inflammable", kemler: "23" },
    "1951": { name: "Argon liquide refrigere", class: "2.2", danger: "Asphyxiant, risque de gelure", kemler: "22" },
    "1965": { name: "Hydrocarbures gazeux en melange (GNL)", class: "2.1", danger: "Gaz inflammable", kemler: "23" },
    "1966": { name: "Hydrogene liquide refrigere", class: "2.1", danger: "Gaz inflammable, risque de gelure", kemler: "223" },
    "1971": { name: "Methane comprime (GNV)", class: "2.1", danger: "Gaz inflammable", kemler: "23" },
    "1972": { name: "Methane liquide refrigere (GNL)", class: "2.1", danger: "Gaz inflammable, risque de gelure", kemler: "223" },
    "1977": { name: "Azote liquide refrigere", class: "2.2", danger: "Asphyxiant, risque de gelure", kemler: "22" },
    "1978": { name: "Propane", class: "2.1", danger: "Gaz extremement inflammable, risque BLEVE", kemler: "23" },
    "1986": { name: "Alcools inflammables", class: "3", danger: "Liquide inflammable et toxique", kemler: "336" },
    "1993": { name: "Liquide inflammable, N.S.A.", class: "3", danger: "Liquide inflammable", kemler: "30" },
    "2014": { name: "Peroxyde d'hydrogene (eau oxygenee)", class: "5.1", danger: "Comburant corrosif", kemler: "58" },
    "2015": { name: "Peroxyde d'hydrogene stabilise", class: "5.1", danger: "Comburant corrosif", kemler: "558" },
    "2031": { name: "Acide nitrique", class: "8", danger: "Corrosif et comburant", kemler: "885" },
    "2067": { name: "Engrais au nitrate d'ammonium", class: "5.1", danger: "Comburant, risque d'explosion", kemler: "50" },
    "2187": { name: "Dioxyde de carbone liquide refrigere", class: "2.2", danger: "Asphyxiant, gelure", kemler: "22" },
    "2209": { name: "Formaldehyde en solution (formol)", class: "8", danger: "Corrosif, toxique, cancerogene", kemler: "80" },
    "2447": { name: "Phosphore blanc fondu", class: "4.2", danger: "Inflammation spontanee, toxique", kemler: "446" },
    "2672": { name: "Ammoniac en solution", class: "8", danger: "Corrosif", kemler: "80" },
    "2794": { name: "Batteries a electrolyte acide", class: "8", danger: "Corrosif, risque de degagement d'hydrogene", kemler: "80" },
    "2809": { name: "Mercure", class: "8", danger: "Toxique et polluant", kemler: "86" },
    "2814": { name: "Matiere infectieuse pour l'homme", class: "6.2", danger: "Risque biologique", kemler: "606" },
    "2900": { name: "Matiere infectieuse pour les animaux", class: "6.2", danger: "Risque biologique", kemler: "606" },
    "2908": { name: "Matiere radioactive, emballage excepte", class: "7", danger: "Faible radioactivite", kemler: "70" },
    "2910": { name: "Matiere radioactive, activite specifique limitee", class: "7", danger: "Radioactif", kemler: "70" },
    "2912": { name: "Matiere radioactive, faible activite specifique", class: "7", danger: "Radioactif", kemler: "70" },
    "2915": { name: "Matiere radioactive, type A", class: "7", danger: "Radioactif", kemler: "70" },
    "2977": { name: "Hexafluorure d'uranium (UF6) fissile", class: "7", danger: "Radioactif, toxique, corrosif", kemler: "78" },
    "3077": { name: "Matiere dangereuse pour l'environnement (solide)", class: "9", danger: "Ecotoxique", kemler: "90" },
    "3082": { name: "Matiere dangereuse pour l'environnement (liquide)", class: "9", danger: "Ecotoxique", kemler: "90" },
    "3091": { name: "Piles au lithium metal", class: "9", danger: "Risque d'incendie, emballement thermique", kemler: "90" },
    "3166": { name: "Vehicule a propulsion par gaz inflammable / batterie", class: "9", danger: "Risque d'incendie ou de fuite de gaz", kemler: "90" },
    "3171": { name: "Vehicule a batterie ou appareil a batterie", class: "9", danger: "Risque d'emballement thermique", kemler: "90" },
    "3257": { name: "Liquide eleve en temperature (>100C)", class: "9", danger: "Brulures thermiques", kemler: "99" },
    "3291": { name: "Dechets d'hopital", class: "6.2", danger: "Risque infectieux", kemler: "606" },
    "3375": { name: "Nitrate d'ammonium en emulsion (explosif de mine)", class: "5.1", danger: "Comburant, risque d'explosion", kemler: "559" },
    "3480": { name: "Piles au lithium-ion", class: "9", danger: "Risque d'incendie, emballement thermique", kemler: "90" },
    "3481": { name: "Piles au lithium-ion dans un equipement", class: "9", danger: "Risque d'incendie", kemler: "90" },
    "3482": { name: "Piles au lithium metal dans un equipement", class: "9", danger: "Risque d'incendie", kemler: "90" }
};
