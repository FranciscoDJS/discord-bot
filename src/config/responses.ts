export interface TriggerResponse {
  triggers: string[];
  response: string;
  caseSensitive?: boolean;
  imagePath?: string; // Path to image file in assets/images/ OR direct image URL
}

export interface ResponseConfig {
    correctCinco: TriggerResponse;
    misspelledCinco: TriggerResponse;
    afedo: TriggerResponse;
    tits: TriggerResponse;
    // Add more categories here as needed
}

export const responseConfig: ResponseConfig = {
    correctCinco: {
        triggers: ['5', 'cinco'],
        response: 'Por el culo te la hinco',
        caseSensitive: false,
        imagePath: 'https://media0.giphy.com/media/v1.Y2lkPTc5MGI3NjExYW8wMzc1ZHV4cDAydGwyMGRzcWk2a2Y0OHA2dGVxajJtdGVzcGtpbyZlcD12MV9pbnRlcm5hbF9naWZfYnlfaWQmY3Q9Zw/quxtCi0W4uNdzJEsdC/giphy.gif'
    },
    misspelledCinco: {
        triggers: [
            // Original variations
            'sinco', 'cinko', 'sinko', 'zinko', 'zynko', 'sink0', 'c1nco', 'cinc0', 'zynk0', 'zink0',

            // Letter substitutions (c → s/z/x/k/q)
            's1nko', 'z1nko', 'x1nko', 'q1nko',
            'sinc0', 'zinc0', 'xinc0', 'qinc0',

            // Letter substitutions (i → y/e/a/u)
            'cynco', 'cenco', 'canco', 'cunco',
            'cynk0', 'cenk0', 'cank0', 'cunk0',

            // Letter substitutions (n → m/ñ)
            'cimco', 'ciñco', 'c1mco', 'c1ñco',
            'cimk0', 'ciñk0', 'c1mk0', 'c1ñk0',

            // Letter substitutions (c → k/q/s/z)
            's1nco', 'z1nco',
            's1nk0', 'z1nk0',



            // Double letters and variations
            /* 'ccinco', 'ciinco', 'cinnco', 'cincco',
            'cc1nc0', 'c11nc0', 'c1nnc0', 'c1ncc0', */

        ],
        response: 'Aprende a escribir chamaco pndjo 🗿',
        caseSensitive: false,
        imagePath: 'assets/images/aprende-escribir.gif'
    },
    afedo: {
        triggers: ['afedo'],
        response: '',
        caseSensitive: false,
        imagePath: 'https://media4.giphy.com/media/v1.Y2lkPTc5MGI3NjExdnM4MXU4bDNuZjFwNnpwaDJnNDlidWxmeHZieGM3dDJuendjbzE4dCZlcD12MV9pbnRlcm5hbF9naWZfYnlfaWQmY3Q9Zw/cE3H2q4M2dsPgTJfBz/giphy.gif'
    },
    tits: {
        triggers: ['tits', 'tetas'],
        response: '',
        caseSensitive: false,
        imagePath: 'https://media4.giphy.com/media/v1.Y2lkPTc5MGI3NjExYXp3cDg0cHhzMHFtbWFyOGlyajZ0cHJxbGFoMTMyZjd2ZTJkdW12cyZlcD12MV9pbnRlcm5hbF9naWZfYnlfaWQmY3Q9Zw/44ei3XfbW7y4U/giphy.gif'
    }
    // Add more response categories here
};

// Helper function to get all triggers
export function getAllTriggers(): string[] {
    return Object.values(responseConfig)
        .flatMap(config => config.triggers);
}

// Helper function to find matching response config
export function findMatchingResponse(message: string): TriggerResponse | null {
    const lowerMessage = message.toLowerCase();

    for (const config of Object.values(responseConfig)) {
        if (config.caseSensitive === false) {
            // Case-insensitive matching
            const hasMatch = config.triggers.some((trigger: string) =>
                lowerMessage.includes(trigger.toLowerCase())
            );
            if (hasMatch) {
                return config;
            }
        } else {
            // Case-sensitive matching
            const hasMatch = config.triggers.some((trigger: string) =>
                message.includes(trigger)
            );
            if (hasMatch) {
                return config;
            }
        }
    }

    return null;
}