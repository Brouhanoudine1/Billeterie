
import { z } from "zod";

export const AuthValidation = z.object({
    account_name: z.string()
        .trim()
        .min(1, {
            error: "Le nom doit contenir au moins 1 caractère."
        }),

    account_email: z.string()
        .trim()
        .email({
            error: "L'adresse e-mail saisie est incorrecte."
        })
        .toLowerCase(),

    passwords: z.string()
        .min(8, {
            error: "Le mot de passe doit contenir au moins 8 caractères."
        })
        .regex(/^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[^A-Za-z0-9]).+$/, {
            error: "Le mot de passe doit contenir une minuscule, une majuscule, un chiffre et un caractère spécial."
        })
});
export const loginValidation = z.object({
    account_email: z.string({
        error: "Veuillez renseigner le champs email"
    }).trim().email({
        error: "Adresse e-mail invalide."
    }),

    passwords: z.string({
        error: "Veuillez renseigner le champs email"
    }).min(1, {
        error: "Veuillez saisir votre mot de passe."
    })
});


