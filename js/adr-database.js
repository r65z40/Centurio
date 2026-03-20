/**
 * Base de donnees ADR / N° ONU pour matieres dangereuses
 */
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
        description: "Gaz qui, a 20°C et a une pression de 101,3 kPa, sont inflammables en melange a 13% ou moins avec l'air.",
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
        description: "Liquides dont le point d'eclair est inferieur a 60°C et qui sont susceptibles de s'enflammer.",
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
        description: "Matieres contenant des micro-organismes viables (bacteries, virus, parasites, champignons) pathogenes pour l'homme ou l'animal.",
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
        description: "Matieres contenant des radionucleides dont l'activite massique et l'activite totale depassent les seuils reglementaires.",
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
        description: "Matieres et objets qui presentent un danger non couvert par les autres classes (piles au lithium, matieres chaudes, etc.).",
        precautions: [
            "Identifier precisement la matiere",
            "Se referer a la fiche de securite",
            "Porter un EPI adapte",
            "Perimetre de securite selon la matiere",
            "Consulter le CMIC si necessaire"
        ]
    }
};

/**
 * Base de donnees simplifiee des numeros ONU les plus courants
 */
const ONU_DATABASE = {
    "1001": { name: "Acetylene dissous", class: "2.1", danger: "Gaz extremement inflammable" },
    "1005": { name: "Ammoniac anhydre", class: "2.3", danger: "Gaz toxique et corrosif" },
    "1011": { name: "Butane", class: "2.1", danger: "Gaz extremement inflammable" },
    "1013": { name: "Dioxyde de carbone (CO2)", class: "2.2", danger: "Gaz asphyxiant sous pression" },
    "1017": { name: "Chlore", class: "2.3", danger: "Gaz tres toxique, corrosif" },
    "1023": { name: "Gaz de houille comprime", class: "2.3", danger: "Gaz toxique inflammable" },
    "1038": { name: "Ethylene refrigere liquide", class: "2.1", danger: "Gaz inflammable, risque de gelure" },
    "1049": { name: "Hydrogene comprime", class: "2.1", danger: "Gaz extremement inflammable" },
    "1050": { name: "Acide chlorhydrique", class: "8", danger: "Liquide corrosif et toxique" },
    "1053": { name: "Sulfure d'hydrogene (H2S)", class: "2.3", danger: "Gaz extremement toxique et inflammable" },
    "1072": { name: "Oxygene comprime", class: "2.2", danger: "Comburant, risque d'incendie" },
    "1073": { name: "Oxygene liquide refrigere", class: "2.2", danger: "Comburant, risque de gelure et incendie" },
    "1075": { name: "GPL (Gaz de petrole liquefie)", class: "2.1", danger: "Gaz extremement inflammable, risque BLEVE" },
    "1076": { name: "Phosgene", class: "2.3", danger: "Gaz extremement toxique" },
    "1079": { name: "Dioxyde de soufre (SO2)", class: "2.3", danger: "Gaz toxique et corrosif" },
    "1090": { name: "Acetone", class: "3", danger: "Liquide tres inflammable" },
    "1114": { name: "Benzene", class: "3", danger: "Liquide inflammable, cancerogene" },
    "1170": { name: "Ethanol (alcool ethylique)", class: "3", danger: "Liquide inflammable" },
    "1202": { name: "Gazole / Diesel", class: "3", danger: "Liquide inflammable" },
    "1203": { name: "Essence pour moteurs", class: "3", danger: "Liquide tres inflammable, vapeurs explosives" },
    "1223": { name: "Kerosene", class: "3", danger: "Liquide inflammable" },
    "1230": { name: "Methanol", class: "3", danger: "Liquide inflammable et toxique" },
    "1267": { name: "Petrole brut", class: "3", danger: "Liquide inflammable" },
    "1268": { name: "Distillats de petrole", class: "3", danger: "Liquide inflammable" },
    "1294": { name: "Toluene", class: "3", danger: "Liquide inflammable" },
    "1300": { name: "Essence de terebenthine", class: "3", danger: "Liquide inflammable" },
    "1381": { name: "Phosphore blanc", class: "4.2", danger: "Inflammation spontanee, tres toxique" },
    "1402": { name: "Carbure de calcium", class: "4.3", danger: "Degage de l'acetylene au contact de l'eau" },
    "1428": { name: "Sodium", class: "4.3", danger: "Reagit violemment avec l'eau" },
    "1463": { name: "Trioxyde de chrome", class: "5.1", danger: "Comburant toxique" },
    "1495": { name: "Chlorate de sodium", class: "5.1", danger: "Comburant puissant" },
    "1613": { name: "Acide cyanhydrique (HCN)", class: "6.1", danger: "Liquide extremement toxique" },
    "1654": { name: "Nicotine", class: "6.1", danger: "Poison violent" },
    "1680": { name: "Cyanure de potassium", class: "6.1", danger: "Extremement toxique" },
    "1689": { name: "Cyanure de sodium", class: "6.1", danger: "Extremement toxique" },
    "1744": { name: "Brome", class: "8", danger: "Liquide corrosif et toxique" },
    "1789": { name: "Acide chlorhydrique en solution", class: "8", danger: "Liquide corrosif" },
    "1790": { name: "Acide fluorhydrique (HF)", class: "8", danger: "Tres corrosif et toxique, brulures graves" },
    "1805": { name: "Acide phosphorique", class: "8", danger: "Liquide corrosif" },
    "1823": { name: "Hydroxyde de sodium (soude)", class: "8", danger: "Solide corrosif" },
    "1824": { name: "Hydroxyde de sodium en solution", class: "8", danger: "Liquide corrosif" },
    "1830": { name: "Acide sulfurique", class: "8", danger: "Liquide tres corrosif" },
    "1831": { name: "Acide sulfurique fumant", class: "8", danger: "Extremement corrosif, fumees toxiques" },
    "1863": { name: "Carburant pour moteurs d'avion", class: "3", danger: "Liquide inflammable" },
    "1869": { name: "Magnesium (copeaux)", class: "4.1", danger: "Solide inflammable" },
    "1942": { name: "Nitrate d'ammonium", class: "5.1", danger: "Comburant, risque d'explosion" },
    "1950": { name: "Aerosols", class: "2.1", danger: "Recipient sous pression, inflammable" },
    "1951": { name: "Argon liquide refrigere", class: "2.2", danger: "Asphyxiant, risque de gelure" },
    "1965": { name: "Hydrocarbures gazeux en melange (GNL)", class: "2.1", danger: "Gaz inflammable" },
    "1966": { name: "Hydrogene liquide refrigere", class: "2.1", danger: "Gaz inflammable, risque de gelure" },
    "1971": { name: "Methane comprime (GNV)", class: "2.1", danger: "Gaz inflammable" },
    "1972": { name: "Methane liquide refrigere (GNL)", class: "2.1", danger: "Gaz inflammable, risque de gelure" },
    "1977": { name: "Azote liquide refrigere", class: "2.2", danger: "Asphyxiant, risque de gelure" },
    "1978": { name: "Propane", class: "2.1", danger: "Gaz extremement inflammable, risque BLEVE" },
    "1986": { name: "Alcools inflammables", class: "3", danger: "Liquide inflammable et toxique" },
    "1993": { name: "Liquide inflammable, N.S.A.", class: "3", danger: "Liquide inflammable" },
    "2014": { name: "Peroxyde d'hydrogene (eau oxygenee)", class: "5.1", danger: "Comburant corrosif" },
    "2015": { name: "Peroxyde d'hydrogene stabilise", class: "5.1", danger: "Comburant corrosif" },
    "2031": { name: "Acide nitrique", class: "8", danger: "Corrosif et comburant" },
    "2067": { name: "Engrais au nitrate d'ammonium", class: "5.1", danger: "Comburant, risque d'explosion" },
    "2187": { name: "Dioxyde de carbone liquide refrigere", class: "2.2", danger: "Asphyxiant, gelure" },
    "2209": { name: "Formaldehyde en solution (formol)", class: "8", danger: "Corrosif, toxique, cancerogene" },
    "2447": { name: "Phosphore blanc fondu", class: "4.2", danger: "Inflammation spontanee, toxique" },
    "2672": { name: "Ammoniac en solution", class: "8", danger: "Corrosif" },
    "2794": { name: "Batteries a electrolyte acide", class: "8", danger: "Corrosif, risque de degagement d'hydrogene" },
    "2809": { name: "Mercure", class: "8", danger: "Toxique et polluant" },
    "2814": { name: "Matiere infectieuse pour l'homme", class: "6.2", danger: "Risque biologique" },
    "2900": { name: "Matiere infectieuse pour les animaux", class: "6.2", danger: "Risque biologique" },
    "2908": { name: "Matiere radioactive, emballage excepte", class: "7", danger: "Faible radioactivite" },
    "2910": { name: "Matiere radioactive, activite specifique limitee", class: "7", danger: "Radioactif" },
    "2912": { name: "Matiere radioactive, faible activite specifique", class: "7", danger: "Radioactif" },
    "2915": { name: "Matiere radioactive, type A", class: "7", danger: "Radioactif" },
    "2977": { name: "Hexafluorure d'uranium (UF6) fissile", class: "7", danger: "Radioactif, toxique, corrosif" },
    "3077": { name: "Matiere dangereuse pour l'environnement (solide)", class: "9", danger: "Ecotoxique" },
    "3082": { name: "Matiere dangereuse pour l'environnement (liquide)", class: "9", danger: "Ecotoxique" },
    "3091": { name: "Piles au lithium metal", class: "9", danger: "Risque d'incendie, emballement thermique" },
    "3166": { name: "Vehicule a propulsion par gaz inflammable / batterie", class: "9", danger: "Risque d'incendie ou de fuite de gaz" },
    "3171": { name: "Vehicule a batterie ou appareil a batterie", class: "9", danger: "Risque d'emballement thermique" },
    "3257": { name: "Liquide eleve en temperature (>100C)", class: "9", danger: "Brulures thermiques" },
    "3291": { name: "Dechets d'hopital", class: "6.2", danger: "Risque infectieux" },
    "3375": { name: "Nitrate d'ammonium en emulsion (explosif de mine)", class: "5.1", danger: "Comburant, risque d'explosion" },
    "3480": { name: "Piles au lithium-ion", class: "9", danger: "Risque d'incendie, emballement thermique" },
    "3481": { name: "Piles au lithium-ion dans un equipement", class: "9", danger: "Risque d'incendie" },
    "3482": { name: "Piles au lithium metal dans un equipement", class: "9", danger: "Risque d'incendie" }
};
