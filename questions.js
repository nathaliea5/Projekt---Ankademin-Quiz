// Alla frågor har samma form. correct = index (0-baserat) för rätt svar.
// 2 alternativ = sant/falskt, 4 alternativ + 1 rätt = multiple choice,
// 4 alternativ + flera rätt = checkboxar.
const QUESTIONS = [
    // Sant/falskt
    { text: "Sjön Vättern är Sveriges största sjö.", options: ["Sant", "Falskt"], correct: [1] },
    { text: "Eiffeltornet ligger i Paris.", options: ["Sant", "Falskt"], correct: [0] },
    { text: "När klockan är 12.00 i Stockholm är det tidigare på dagen i New York.", options: ["Sant", "Falskt"], correct: [0] },
    { text: "Egypten ligger i Sydamerika.", options: ["Sant", "Falskt"], correct: [1] },


    // Multiple choice
    { text: "Vilken stad är Japans huvudstad?", options: ["Kyoto", "Osaka", "Tokyo", "Seoul"], correct: [2] },
    { text: "Vilken valuta används i Norge?", options: ["Euro", "Norsk krona", "Svensk krona", "Dollar"], correct: [1] },
    { text: "I vilket land ligger staden Marrakech?", options: ["Tunisien", "Egypten", "Marocko", "Turkiet"], correct: [2] },
    { text: "Vilket är världens största hav?", options: ["Atlanten", "Indiska oceanen", "Norra ishavet", "Stilla havet"], correct: [3] },


    // Flera rätta svar
    { text: "Vilka av dessa städer är huvudstäder?", options: ["Lissabon", "Madrid", "Barcelona", "Sydney"], correct: [0, 1] },
    { text: "Vilka länder har landgräns mot Sverige?", options: ["Norge", "Finland", "Island", "Polen"], correct: [0, 1] },
    { text: "Vilka av dessa är öar?", options: ["Gotland", "Bali", "Island", "Schweiz"], correct: [0, 1, 2] },
    { text: "Vilka av dessa är officiella språk i Schweiz?", options: ["Tyska", "Franska", "Italienska", "Spanska"], correct: [0, 1, 2] },
];