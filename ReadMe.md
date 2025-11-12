# API Meteo User Lookup

Questo progetto è un semplice script in **TypeScript** che dimostra l'integrazione di due API esterne:
1.  **JSONPlaceholder** per simulare il recupero dei dati utente.
2.  **Open-Meteo** per ottenere le condizioni meteorologiche attuali in base alle coordinate geografiche dell'utente.

Lo script seleziona un utente casuale da un elenco e recupera il meteo per la sua posizione.

## Prerequisiti

Per eseguire questo script è necessario avere installato:

*   **Node.js** (versione 14 o superiore)
*   **npm** o **Yarn**
*   **TypeScript** e **ts-node** per l'esecuzione diretta del file `.ts`

## Installazione

1.  **Clona il repository** (o estrai il contenuto del file zip).
2.  **Naviga nella directory del progetto**:
    ```bash
    cd API_Meteo
    ```
3.  **Inizializza il progetto e installa le dipendenze**.
    *Nota: Lo script utilizza la libreria `axios`.*
    ```bash
    # Se non hai un package.json, puoi crearlo con:
    # npm init -y
    
    # Installa le dipendenze necessarie
    npm install axios
    
    # Installa le dipendenze di sviluppo per TypeScript
    npm install -D typescript @types/node @types/axios ts-node
    ```

## Utilizzo

Esegui lo script direttamente utilizzando `ts-node`:

```bash
ts-node weather_api_user_lookup.ts
```

### Output Esempio

L'output dello script sarà simile al seguente:

```
Selected User: Leanne Graham (ID: 1)
Current Weather: {
  "latitude": 52.52,
  "longitude": 13.41,
  "temperature": 12.5,
  "windspeed": 10.3,
  "winddirection": 245,
  "weathercode": 3,
  "is_day": 1,
  "time": "2025-11-12T10:00"
}
```

## Logica dello Script

Il file `weather_api_user_lookup.ts` esegue i seguenti passaggi in sequenza:

1.  **Selezione Casuale**: Genera un ID utente casuale tra 1 e 10.
2.  **Recupero Utenti**: Effettua una chiamata GET a `https://jsonplaceholder.typicode.com/users`.
3.  **Ricerca Coordinate**: Trova l'utente selezionato e ne estrae la latitudine e longitudine (`user.address.geo.lat` e `user.address.geo.lng`).
4.  **Recupero Meteo**: Utilizza le coordinate per effettuare una chiamata GET a `https://api.open-meteo.com/v1/forecast?latitude={lat}&longitude={lng}&current_weather=true`.
5.  **Stampa Risultati**: Stampa il nome dell'utente e i dati meteorologici attuali.

## API Utilizzate

| Servizio | Endpoint | Scopo |
| :--- | :--- | :--- |
| **JSONPlaceholder** | `https://jsonplaceholder.typicode.com/users` | Fornisce dati utente fittizi, incluse le coordinate geografiche. |
| **Open-Meteo** | `https://api.open-meteo.com/v1/forecast` | Fornisce dati meteorologici gratuiti e open-source. |

---
*Questo progetto è stato creato come esercizio pratico per l'integrazione di API esterne.*
