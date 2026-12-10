# Ankademins resequiz

Ett quiz om resor och geografi, byggt med HTML, CSS och JavaScript som en del av uppgiften *Projekt - Ankademin Quiz*. Användaren svarar på 12 frågor, får feedback efter varje fråga och ser ett resultat med en genomgång i slutet.

## Kom igång

1. Ladda ner eller klona projektet.
2. Öppna `index.html` i en webbläsare. Ingen installation eller server behövs.

## Funktioner

- **12 frågor** med tre olika frågetyper:
  - Sant/falskt (2 alternativ)
  - Multiple choice (4 alternativ, 1 rätt)
  - Flera rätta svar (4 checkboxar, 2 eller 3 rätt)
- **Feedback direkt** efter varje fråga. Rätt och fel svar markeras med färg och text.
- **Resultat** med antal rätt och ett betyg i färg:
  - under 50 % – Underkänt (rött)
  - 50–75 % – Bra (orange)
  - över 75 % – Riktigt bra jobbat (grönt)
- **Genomgång** av alla frågor efter quizet, med användarens svar och rätt svar.
- **Dark mode och light mode**. Valet sparas i webbläsaren.
- **Slumpad frågeordning** varje gång man spelar.
- **High score** som sparas i localStorage.

## Filer

| Fil | Innehåll |
|---|---|
| `index.html` | Sidans struktur: startsida, quiz och resultat |
| `style.css` | Utseende, färger och dark/light mode |
| `questions.js` | Alla frågor och svar |
| `index.js` | Quizets logik |

## Lägga till eller ändra frågor

Alla frågor ligger i `questions.js` och har samma form:

```javascript
{ text: "Vilken stad är Japans huvudstad?", options: ["Kyoto", "Osaka", "Tokyo", "Seoul"], correct: [2] }
```

- `text` är frågan.
- `options` är svarsalternativen.
- `correct` är en lista med index för de rätta svaren. Det första alternativet har index 0.

Frågetypen avgörs av datan. Två alternativ ger sant/falskt, fyra alternativ med ett rätt svar ger multiple choice och flera rätta svar ger checkboxar. Resten av koden behöver inte ändras.

## Teknisk beskrivning

Koden följer DRY-principen. Alla frågetyper använder samma funktioner för att visa en fråga (`renderQuestion`), rätta svaret (`checkAnswer`) och jämföra svar (`sameSet`). Det finns inga separata kodgrenar per frågetyp.

Webbläsarens localStorage används för tema och high score.
