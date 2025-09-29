/**
 * !!! ATENȚIE: ACESTA ESTE COD DE SERVER (BACK-END) !!!
 * 
 * Acest fișier reprezintă un API endpoint pentru PREGĂTIREA unei plăți Netopia.
 * Rolul său este să preia datele brute de la client (front-end), să le proceseze folosind
 * cheile secrete stocate în siguranță pe server, și să returneze datele criptate
 * necesare pentru a redirecționa utilizatorul către Netopia.
 * 
 * În producție, secretele (MERCHANT_ID, PRIVATE_KEY, PUBLIC_KEY) trebuie stocate
 * ca Environment Variables pe platforma de hosting (ex: Vercel, Netlify).
 */

// Interfețe simulate pentru request și response, similare cu cele din Next.js sau Express
interface MockServerRequest {
    body: {
        amount: number;
        firstName: string;
        lastName: string;
        email: string;
    };
    method: 'POST';
}

interface MockServerResponse {
    status: (code: number) => {
        json: (body: any) => void;
    };
}

// --- Funcții Helper (care ar rula pe SERVER) ---
// Acestea ar trebui înlocuite cu implementări reale folosind biblioteci de criptografie (ex: 'crypto' din Node.js)

const encryptData = (data: string, publicKey: string): string => {
    // Implementare reală de criptare RSA cu cheia publică a Netopia
    console.log("SERVER: Se criptează datele cu cheia publică...");
    return btoa(data); // SIMULARE
};

const signData = (data: string, privateKey: string): string => {
    // Implementare reală de semnare RSA-SHA256 cu cheia privată a comerciantului
    console.log("SERVER: Se semnează datele cu cheia privată...");
    return btoa(data); // SIMULARE
};


export default function handler(req: MockServerRequest, res: MockServerResponse) {
    if (req.method !== 'POST') {
        return res.status(405).json({ error: 'Method Not Allowed' });
    }

    try {
        const { amount, firstName, lastName, email } = req.body;

        // --- Pasul 1: Validarea datelor de intrare (esențială pe back-end) ---
        if (!amount || amount <= 0 || !firstName || !lastName || !email) {
            return res.status(400).json({ error: 'Date invalide. Toate câmpurile sunt obligatorii.' });
        }

        // --- Pasul 2: Încarcă secretele din Environment Variables ---
        const merchantId = process.env.NETOPIA_MERCHANT_ID;
        const netopiaPublicKey = process.env.NETOPIA_PUBLIC_KEY;
        const merchantPrivateKey = process.env.MERCHANT_PRIVATE_KEY;
        const netopiaUrl = process.env.NETOPIA_URL || 'http://sandboxsecure.mobilpay.ro';

        if (!merchantId || !netopiaPublicKey || !merchantPrivateKey) {
             console.error("SERVER: Lipsesc variabilele de mediu pentru Netopia.");
             return res.status(500).json({ error: 'Serviciul de plăți nu este configurat pe server. Contactează administratorul.' });
        }

        // --- Pasul 3: Construiește obiectul de plată ---
        const orderId = `AU-${Date.now()}`;
        // Asigură-te că domeniul este corect pentru mediul de producție
        const domain = process.env.VERCEL_URL ? `https://${process.env.VERCEL_URL}` : 'http://localhost:3000';
        
        const notifyUrl = `${domain}/api/netopia/notify`;
        const returnUrl = `${domain}?payment=success`;
        const cancelUrl = `${domain}?payment=error`;

        const paymentDetails = {
            invoice: {
                currency: "RON",
                amount: amount.toString(),
                details: `Donatie Aripi-Urbane - ${orderId}`,
                contact_info: {
                    billing: { first_name: firstName, last_name: lastName, email: email },
                    shipping: { first_name: firstName, last_name: lastName, email: email }
                }
            },
            orderId: orderId,
            notifyUrl: notifyUrl,
            returnUrl: returnUrl,
            cancelUrl: cancelUrl,
        };

        // --- Pasul 4: Criptează și semnează datele ---
        const paymentDetailsString = JSON.stringify(paymentDetails);
        const env_key = encryptData(paymentDetailsString, netopiaPublicKey);
        const data = signData(env_key, merchantPrivateKey);

        // --- Pasul 5: Returnează datele procesate către front-end ---
        return res.status(200).json({
            env_key,
            data,
            merchant: merchantId,
            url: netopiaUrl
        });

    } catch (error) {
        console.error("SERVER: Eroare la pregătirea plății:", error);
        return res.status(500).json({ error: 'A apărut o eroare internă la procesarea plății.' });
    }
}