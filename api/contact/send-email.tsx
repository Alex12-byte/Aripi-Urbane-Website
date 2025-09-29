/**
 * !!! ATENȚIE: ACESTA ESTE COD DE SERVER (BACK-END) !!!
 * 
 * Acest fișier reprezintă un API endpoint pentru trimiterea unui email prin EmailJS.
 * Rolul său este să acționeze ca un intermediar sigur între formularul de contact (front-end)
 * și serviciul EmailJS.
 * 
 * În producție, secretele (SERVICE_ID, TEMPLATE_ID, PRIVATE_KEY) trebuie stocate
 * ca Environment Variables pe platforma de hosting.
 */

// Interfețe simulate pentru request și response
interface MockServerRequest {
    body: {
        name: string;
        email: string;
        subject: string;
        message: string;
    };
    method: 'POST';
}

interface MockServerResponse {
    status: (code: number) => {
        json: (body: any) => void;
    };
}

export default async function handler(req: MockServerRequest, res: MockServerResponse) {
    if (req.method !== 'POST') {
        return res.status(405).json({ error: 'Method Not Allowed' });
    }

    try {
        const { name, email, subject, message } = req.body;

        if (!name || !email || !subject || !message) {
            return res.status(400).json({ error: 'Toate câmpurile sunt obligatorii.' });
        }

        // --- Pasul 1: Încarcă secretele din Environment Variables ---
        const serviceID = process.env.EMAILJS_SERVICE_ID;
        const templateID = process.env.EMAILJS_TEMPLATE_ID;
        const publicKey = process.env.EMAILJS_PUBLIC_KEY;
        const privateKey = process.env.EMAILJS_PRIVATE_KEY;
        
        // Verificăm dacă secretele sunt configurate
        if (!serviceID || !templateID || !publicKey || !privateKey) {
            console.error("SERVER: Secretele EmailJS nu sunt configurate în environment variables.");
            return res.status(500).json({ error: 'Serviciul de email nu este configurat corect.' });
        }
        
        // --- Pasul 2: Pregătește datele pentru a fi trimise la EmailJS ---
        const templateParams = {
            name: name,
            email: email,
            subject: subject,
            message: message,
        };

        const dataToSend = {
            service_id: serviceID,
            template_id: templateID,
            user_id: publicKey,
            template_params: templateParams,
            accessToken: privateKey
        };

        // --- Pasul 3: Trimite cererea către API-ul EmailJS ---
        const emailJsResponse = await fetch('https://api.emailjs.com/api/v1.0/email/send', {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
            },
            body: JSON.stringify(dataToSend)
        });

        if (!emailJsResponse.ok) {
            const errorText = await emailJsResponse.text();
            throw new Error(`Eroare de la EmailJS: ${errorText}`);
        }
        
        // --- Pasul 4: Returnează un răspuns de succes către front-end ---
        return res.status(200).json({ success: true, message: 'Email trimis cu succes!' });

    } catch (error) {
        console.error("SERVER: Eroare la trimiterea email-ului:", error);
        return res.status(500).json({ error: 'A apărut o eroare internă la trimiterea mesajului.' });
    }
}