import { loginValidation, AuthValidation } from "../validations/auth.validation.js";
import { serviceAuth } from "../services/auth.service.js";

export const CreateAccount = async (req, res) => {
    try {
        const dataValidation = AuthValidation.parse(req.body);

        await serviceAuth.CreateAccount(dataValidation);

        return res.status(202).json({
            message: "Un code de vérification a été envoyé à votre adresse e-mail."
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
            error.message === "Vous devez être inscrit au préalable." ||
            error.message === "Impossible d'identifier le propriétaire du compte."
        ) {
            return res.status(403).json({
                message: error.message
            });
        }

        if (error.message === "Cette adresse e-mail est déjà associée à un compte.") {
            return res.status(409).json({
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

        return res.status(500).json({
            message: "Une erreur interne est survenue."
        });
    }
};

export const login = async (req, res) => {
    try {
        const dataValidation = loginValidation.parse(req.body);

        const result = await serviceAuth.login(dataValidation);

        res.status(200).json({
            message: "Vous êtes connecté !",
            user: result.user,
            token: result.token
        })
    } catch (error) {
        if (error.name === "ZodError") {
            return res.status(400).json({
                errors: error.issues.map((issue) => ({
                    message: issue.message
                }))
            })
        }
        if(error.message === "Adresse email ou mot de passe incorrect.") {
            return res.status(401).json({
                message: "Adresse email ou mot de passe incorrect."
            })
        }
        return res.status(500).json({
            message: "Une erreur interne est survenue."
        })

    }
}