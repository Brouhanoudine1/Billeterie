
import { z } from "zod";

const VerifyOTPValidation = z.object({
    email: z.string()
        .trim()
        .email("L'adresse e-mail est invalide"),

    OTP: z.string()
        .trim()
        .length(6, "Le code de vérification doit contenir 6 chiffres")
        .regex(/^\d{6}$/, "Le code de vérification doit contenir uniquement des chiffres")
});

export default VerifyOTPValidation;
