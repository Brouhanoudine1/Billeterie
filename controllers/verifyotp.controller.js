import VerifyOTPValidation from "../validations/verifyotp.validation.js";
import verifyOTP from "../services/verifyotp.service.js";

export const VerifyOTP = async (req, res) => {
    try {
        const dataValidation = VerifyOTPValidation.parse(req.body);

        const Account = await verifyOTP(
            dataValidation.email,
            dataValidation.OTP
        );

        return res.status(201).json({
            message: "Votre compte a été créé avec succès.",
            account: Account
        });

    } catch (error) {
        if (error.name === "ZodError") {
            return res.status(400).json({
                errors: error.issues.map((issue) => ({
                    message: issue.message
                }))
            });
        }

        if (error.message === "Aucun code de vérification trouvé.") {
            return res.status(404).json({
                message: error.message
            });
        }

        if (
            error.message === "Ce code de vérification a expiré." ||
            error.message === "Nombre maximal de tentatives atteint." ||
            error.message === "Le code de vérification est incorrect."
        ) {
            return res.status(400).json({
                message: error.message
            });
        }

        if (error.message === "Vous devez être inscrit au préalable.") {
            return res.status(403).json({
                message: error.message
            });
        }

        if (error.message === "Impossible d'identifier le propriétaire du compte.") {
            return res.status(400).json({
                message: error.message
            });
        }

        if (error.message === "Cette adresse e-mail est déjà associée à un compte.") {
            return res.status(409).json({
                message: error.message
            });
        }

        return res.status(500).json({
            message: "Une erreur interne est survenue."
        });
    }
};