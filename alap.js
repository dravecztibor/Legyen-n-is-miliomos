// JSON-ben a kérdések
var tomb = 
[
    {
        "kerdes": "Melyik ország fővárosa Varsó?",
        "valaszok": ["Lengyelország", "Csehország", "Litvánia", "Szlovákia"],
        "helyes": 0
    },
    {
        "kerdes": "Melyik a legkisebb prím szám?",
        "valaszok": ["0", "7", "23", "2"],
        "helyes": 3
    },
    {
        "kerdes": "Melyik magyar folyó torkollik a Dunába?",
        "valaszok": ["Maros", "Tisza", "Dráva", "Mindegyik"],
        "helyes": 3
    },
    {
        "kerdes": "Melyik tenger partján fekszik Athén?",
        "valaszok": ["Adriai-tenger", "Égei-tenger", "Fekete-tenger", "Tirrén-tenger"],
        "helyes": 1
    },
    {
        "kerdes": "Ki volt a honfoglaló magyarok fejedelme?",
        "valaszok": ["Koppány", "Árpád", "Géza", "István"],
        "helyes": 1
    },
    {
        "kerdes": "Melyik évben történt a mohácsi csata?",
        "valaszok": ["1241", "1526", "1848", "1703"],
        "helyes": 1
    },
    {
        "kerdes": "Melyik kémiai elem jele az Ag?",
        "valaszok": ["Arany", "Ezüst", "Argon", "Alumínium"],
        "helyes": 1
    },
    {
        "kerdes": "Melyik az Egyesült Államok legnépesebb állama?",
        "valaszok": ["Texas", "Kalifornia", "Florida", "New York"],
        "helyes": 1
    },
    {
        "kerdes": "Ki írta az 'Egri csillagok'-at?",
        "valaszok": ["Jókai Mór", "Mikszáth Kálmán", "Gárdonyi Géza", "Móra Ferenc"],
        "helyes": 2
    },
    {
        "kerdes": "Melyik tudós dolgozta ki az általános relativitáselméletet?",
        "valaszok": ["Newton", "Einstein", "Tesla", "Bohr"],
        "helyes": 1
    },
    {
        "kerdes": "Melyik a világ leghosszabb folyója?",
        "valaszok": ["Nílus", "Amazonas", "Jangce", "Mississippi"],
        "helyes": 1
    },
    {
        "kerdes": "Ki volt Bizánc első császára?",
        "valaszok": ["I. Justinianus", "I. Constantinus", "Heraclius", "II. Theodosius"],
        "helyes": 1
    },
    {
        "kerdes": "Melyik magyar festő alkotta a 'Rőzsehordó nő'-t?",
        "valaszok": ["Csontváry Kosztka Tivadar", "Rippl-Rónai József", "Munkácsy Mihály", "Benczúr Gyula"],
        "helyes": 2
    },
    {
        "kerdes": "Melyik évben írták alá a trianoni békeszerződést?",
        "valaszok": ["1918", "1919", "1920", "1921"],
        "helyes": 2
    },
    {
        "kerdes": "Mi a kémiai jele az ozmium nevű elemnek?",
        "valaszok": ["Os", "Om", "Oz", "Sm"],
        "helyes": 0
    },
    {
        "kerdes": "Melyik bolygó a Naprendszer legnagyobb bolygója?",
        "valaszok": ["Föld", "Jupiter", "Szaturnusz", "Neptunusz"],
        "helyes": 1
    },
    {
        "kerdes": "Melyik magyar város híres a Debreceni Virágkarneválról?",
        "valaszok": ["Szeged", "Debrecen", "Miskolc", "Győr"],
        "helyes": 1
    },
    {
        "kerdes": "Melyik állat a leggyorsabb szárazföldi állat?",
        "valaszok": ["Gepárd", "Oroszlán", "Antilop", "Strucc"],
        "helyes": 0
    },
    {
        "kerdes": "Hány fok a víz forráspontja tengerszinten?",
        "valaszok": ["50 °C", "100 °C", "150 °C", "212 °C"],
        "helyes": 1
    },
    {
        "kerdes": "Ki festette a Mona Lisát?",
        "valaszok": ["Leonardo da Vinci", "Michelangelo", "Raffaello", "Van Gogh"],
        "helyes": 0
    },
    {
        "kerdes": "Ki írta a 'Pál utcai fiúk'-at?",
        "valaszok": ["Jókai Mór", "Molnár Ferenc", "Karinthy Frigyes", "Kosztolányi Dezső"],
        "helyes": 1
    },
    {
        "kerdes": "Melyik kontinens a legnagyobb területű?",
        "valaszok": ["Afrika", "Ázsia", "Amerika", "Európa"],
        "helyes": 1
    }
]

//kiíratás a consolba
console.log(tomb)

//nyeremény szintek
var nyeremenySzintek = ["5000 Ft", "10000 Ft","20000 Ft", "50000 Ft", "70000 Ft", "100000 Ft", "200000 Ft", "500000 Ft", "700000 Ft", "1000000 Ft", "1500000 Ft", "2000000 Ft", "5000000 Ft", "7000000 Ft", "10000000 Ft"];

var jelenlegiKerdes = 0;
var jelenlegiNyeremeny = "";

//betölti a jelenlegi kérdést és megjeleníti a válaszgombokat
function betolKerdes() {
    if (jelenlegiKerdes >= tomb.length) {
        document.getElementById("jatekvege").textContent = `Gratulálok! Nyert összeg: ${jelenlegiNyeremeny}`;
        document.getElementById("jatekvege").style.color = "lightgreen" //az utolsó kérdés után, ha eltalálod a választ akkor zöld szinre vált a felirat
        document.getElementById("kerdes").textContent = "";
        document.getElementById("valaszok").innerHTML = "";
        document.getElementById("nyeremeny").textContent = "";
        return;
    }

    document.getElementById("kerdes").textContent = tomb[jelenlegiKerdes].kerdes;

    var valaszokDiv = document.getElementById("valaszok");
    valaszokDiv.innerHTML = ""; //tisztítjuk a korábbi gombokat

    tomb[jelenlegiKerdes].valaszok.forEach((valasz, i) => {
        var gomb = document.createElement("button");
        gomb.className = "valasz";
        gomb.textContent = valasz;
        gomb.onclick = () => valaszEllenorzi(i);
        valaszokDiv.appendChild(gomb);
    });

    document.getElementById("nyeremeny").textContent = `Aktuális nyeremény: ${nyeremenySzintek[jelenlegiKerdes] || "0 Ft"}`;
    document.getElementById("jatekvege").textContent = ""; //eltüntetjük az esetleges előző üzenetet
}

//ellenőrzi a választ

function valaszEllenorzi(kivalasztottIndex) {
    if (kivalasztottIndex === tomb[jelenlegiKerdes].helyes) {
        jelenlegiNyeremeny = nyeremenySzintek[jelenlegiKerdes] || jelenlegiNyeremeny;
        jelenlegiKerdes++;
        
        betolKerdes();
    }
    else {
        document.getElementById("jatekvege").textContent = `Rossz válasz! Nyert összeg: ${jelenlegiNyeremeny || "0 Ft"}`;
        document.getElementById("kerdes").textContent = "";
        document.getElementById("valaszok").innerHTML = "";
        document.getElementById("nyeremeny").textContent = "";
    }
}

//új játék indítása
function ujraindit(){
    jelenlegiKerdes = 0
    jelenlegiNyeremeny = ""

    //random kérdéseket ad a gép
    tomb.sort(() => Math.random() - 0.5);

    document.getElementById("jatekvege").textContent = ""

    
    //indítás
    betolKerdes();
}




