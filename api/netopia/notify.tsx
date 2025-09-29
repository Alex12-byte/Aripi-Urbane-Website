/**
 * !!! ATENȚIE: ACESTA ESTE COD DE SERVER (BACK-END) !!!
 * 
 * Acest fișier reprezintă un API endpoint (o rută pe un server, ex: Node.js/Express sau o funcție serverless).
 * NU poate rula direct în browser. Scopul său este să primească și să proceseze notificarea automată (IPN)
 * trimisă de serverele Netopia după ce o plată este finalizată (sau eșuează).
 * 
 * Într-o aplicație reală, acest cod ar trebui implementat și găzduit pe o platformă de back-end.
 * 
 * @param request Obiectul cererii HTTP primit de la serverele Netopia. Acesta conține 'data' și 'env_key'.
 * @param response Obiectul răspunsului HTTP pe care serverul tău trebuie să-l trimită înapoi la Netopia.
 */

// Structuri de date simulate pentru a exemplifica. Într-un mediu real (Next.js, Express etc.),
// acestea ar fi `req` și `res` furnizate de framework.
interface MockServerRequest {
    body: {
        data: string;    // Datele criptate și semnate
        env_key: string; // Cheia de criptare a datelor, la rândul ei criptată cu cheia publică
    };
    method: 'POST';
}

// FIX: Moved `setHeader` to be a direct property of `MockServerResponse` to match its usage.
interface MockServerResponse {
    status: (code: number) => {
        send: (body: string) => void;
    };
    setHeader: (key: string, value: string) => void;
}

// --- Funcții Helper (care ar rula pe SERVER) ---

/**
 * Decriptează `env_key` primit de la Netopia folosind cheia PRIVATĂ a comerciantului.
 * @param env_key - Cheia criptată primită de la Netopia.
 * @param merchantPrivateKey - Cheia ta privată, încărcată în mod securizat pe server.
 * @returns Un obiect JSON ce conține cheia simetrică pentru decriptarea datelor.
 */
const decryptEnvKey = (env_key: string, merchantPrivateKey: string): string => {
    console.log("SERVER: Se decriptează env_key...");
    // Aici s-ar folosi o bibliotecă precum OpenSSL sau `crypto` din Node.js pentru decriptare RSA.
    // Acesta este doar un exemplu.
    const decryptedKeyObject = { "alg": "AES-256-GCM", "iv": "...", "key": "...", "tag": "..." };
    return JSON.stringify(decryptedKeyObject);
};

/**
 * Decriptează payload-ul `data` folosind cheia simetrică obținută din `decryptEnvKey`.
 * @param data - Payload-ul criptat de la Netopia.
 * @param decryptedKey - Obiectul cheii simetrice.
 * @returns Un obiect JSON cu detaliile complete ale plății.
 */
const decryptData = (data: string, decryptedKey: any): any => {
    console.log("SERVER: Se decriptează payload-ul 'data'...");
    // Aici s-ar folosi o bibliotecă pentru decriptare AES-256-GCM cu cheia, iv-ul și tag-ul din obiect.
    // Acesta este doar un exemplu.
    const paymentNotification = {
        order: { id: "AU-123456789", timestamp: "...", },
        payment: { amount: "100", currency: "RON", status: "confirmed" /* sau 'canceled', 'failed' etc. */ },
        // ... și alte detalii
    };
    return paymentNotification;
};


// --- Funcția principală a API-ului de notificare ---
export default function handler(req: MockServerRequest, res: MockServerResponse) {
    // Se acceptă doar cereri de tip POST
    if (req.method !== 'POST') {
        res.status(405).send('Method Not Allowed');
        return;
    }

    try {
        const { data, env_key } = req.body;

        // Pasul 1: Încarcă cheia ta privată în mod securizat (ex: din variabile de mediu)
        const merchantPrivateKey = '-----BEGIN PRIVATE KEY-----\n...\n-----END PRIVATE KEY-----'; // NU O STOCA DIRECT ÎN COD!

        // Pasul 2: Decriptează `env_key` cu cheia ta privată pentru a obține cheia simetrică.
        const decryptedKeyJson = decryptEnvKey(env_key, merchantPrivateKey);
        const decryptedKeyObject = JSON.parse(decryptedKeyJson);

        // Pasul 3: Decriptează payload-ul `data` folosind cheia simetrică.
        const paymentDetails = decryptData(data, decryptedKeyObject);
        
        console.log("SERVER: Notificare de plată primită:", paymentDetails);

        // Pasul 4: Procesează notificarea. Aici interacționezi cu baza ta de date.
        // - Caută comanda în baza de date folosind `paymentDetails.order.id`.
        // - Verifică starea plății (`paymentDetails.payment.status`).
        // - Dacă statusul este 'confirmed' sau 'paid', marchează comanda în baza de date ca fiind plătită.
        // - Dacă este 'canceled' sau 'failed', actualizează comanda corespunzător.

        /* Exemplu de logică:
        const orderId = paymentDetails.order.id;
        if (paymentDetails.payment.status === 'confirmed') {
          await database.updateOrder(orderId, { status: 'PLATIT' });
          // Poți trimite un email de confirmare clientului
          console.log(`SERVER: Comanda ${orderId} a fost actualizată ca PLATITĂ.`);
        } else {
          await database.updateOrder(orderId, { status: 'ESUAT' });
          console.log(`SERVER: Comanda ${orderId} a fost marcată ca ESUATĂ.`);
        }
        */

        // Pasul 5: Răspunde serverului Netopia pentru a confirma primirea notificării.
        // Acest pas este CRITIC. Dacă Netopia nu primește exact acest răspuns, va considera că notificarea a eșuat și va reîncerca.
        res.setHeader('Content-Type', 'application/xml');
        res.status(200).send('<?xml version="1.0" encoding="utf-8"?><crc>OK</crc>');

    } catch (error) {
        console.error("SERVER: Eroare la procesarea notificării Netopia:", error);
        // Răspunde cu un mesaj de eroare, dar în formatul așteptat de Netopia.
        const errorMessage = (error as Error).message;
        res.setHeader('Content-Type', 'application/xml');
        res.status(500).send(`<?xml version="1.0" encoding="utf-8"?><crc>${errorMessage}</crc>`);
    }
}
