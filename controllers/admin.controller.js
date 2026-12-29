import { serviceAdmin } from "../services/admin.service.js";
import adminSchema from "../validations/admin.validation.js";
import { Idvalidation } from "../validations/agent.validation.js";

export const CreateAdmin = async(req, res) => {
    try {
        const dataValidation = adminSchema.parse(req.body);

        const Admin = await serviceAdmin.CreateAdmin(dataValidation);

        res.status(200).json({
            message: "Admin créer avec succès !",
            Infos: Admin
        })
    } catch (error) {
        if(error.name === "ZodError") {
            return res.status(400).json({
                errors: error.issues.map((issue) => ({
                    message: issue.message
                }))
            })
        }
        if(error.message === "Aucun élément trouvé") {
            return res.status(404).json({
                message: "Aucun  élément trouvé"
            })
        }
        return res.status(500).json({
            message: "Une erreur interne est survenue"
        })
    }
}

export const GetAllAdmin = async(req, res) => {
    try {
        const Admin = await serviceAdmin.GetAllAdmin();

        res.status(200).json({
            message: "Liste des admins",
            Liste: Admin
        })
    } catch (error) {
        if(error.message === "Pas d'enregistrement") {
            return res.status(404).json({
                message: "Aucun élément touvé"
            })
        }
        return res.status(500).json({
            message: "Une erreur interne est survenue, veuillez réessayer plutard"
        })
    }
};

export const GetAdminByID = async(req, res) => {
    try {
        const {id} = Idvalidation.parse(req.params);

        const Admin = await serviceAdmin.GetAdminByID(id);

        return res.status(200).json({
            message: "Admin trouvé",
            Infos: Admin
        })
    } catch (error) {
        if(error.name === "ZodError") {
            return res.status(400).json({
               message: "Identifiant invalide"
            })
        }
        if(error.message === "Aucun élément trouvé") {
            return res.status(404).json({
                message: "Aucun élément trouvé"
            })
        }
        return res.status(500).json({
            message: "Une erreur interne est survenue"
        })
    }
};

export const UpdateAdmin = async(req, res) => {
    try {
        const {id} = Idvalidation.parse(req.params);
        const dataValidation = adminSchema.parse(req.body);

        const Admin = await serviceAdmin.UpdateAdmin({...dataValidation, id});

        res.status(200).json({
            message: "Modifiaction réussie",
            Données: Admin
        })
    } catch(error) {
        if(error.name === "ZodError") {
            return res.status(400).json({
                errors: error.issues.map((issue) => ({
                    message: issue.message
                }))
            })
        }
        if(error.message === "Aucun élément trouvé") {
            return res.status(404).json({
                message: "Aucun élément trouvé"
            })
        }
        return res.status(500).json({
            message: "Une erreur interne est survenue"
        })
    }
};

export const DeleteAdmin = async (req, res) => {
    try {
        const {id} = Idvalidation.parse(req.params);

        const Admin = await serviceAdmin.DeleteAdmin(id);

        res.status(200).json({
            message: "Admin a été supprimé"
        })
    } catch(error) {
        if(error.name === "ZodError") {
            return res.status(404).json({
                message: "Identifiant invalide"
            })
        }
        if(error.message === "Aucun élément trouvé") {
            return res.status(404).json({
                message: "Aucun élément trouvé"
            })
        }
        return res.status(500).json({
            message: "Une erreur interne est survenue"
        })
    }
};