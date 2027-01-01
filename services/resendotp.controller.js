import { z } from "zod";
import resendOTP from "../services/resendotp.service.js";

const ResendOTPValidation = z.object({
    email: z.string()
        .trim()
        .email("L'adresse e-mail est invalide.")
});

export const ResendOTP = async (req, res) => {
    try {
        const dataValidation = ResendOTPValidation.parse(req.body);

        await resendOTP(dataValidation.email);

        return res.status(200).json({
            message: "Un nouveau code de vérification vous a été envoyé."
        });

    } catch (error) {
        if (error.name === "ZodError") {
            return res.status(400).json({
                errors: error.issues.map((issue) => ({
                    message: issue.message
                }))
            });
        }

        if (
            error.message === "Aucune demande de vérification trouvée pour cette adresse e-mail."
        ) {
            return res.status(404).json({
                message: error.message
            });
        }

        if (
            error.message === "Veuillez attendre 60 secondes avant de demander un nouveau code." ||
            error.message === "Vous avez atteint la limite de 5 envois en 15 minutes."
        ) {
            return res.status(429).json({
                message: error.message
            });
        }

        console.error(error);

        return res.status(500).json({
            message: "Une erreur interne est survenue."
        });
    }
};
