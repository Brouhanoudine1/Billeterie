import { serviceBus } from "../services/bus.service.js";
import { Idvalidation } from "../validations/agent.validation.js";
import BusSchema from "../validations/bus.validation.js";

export const CreateBus = async (req, res) => {
    try {
        const dataValidation = BusSchema.parse(req.body);
        const Bus = await serviceBus.CreateBus(dataValidation);

        res.status(200).json({
            message: "Bus ajouter",
            Bus: Bus
        });
    } catch(error) {
        res.status(500).json({
            message: 'Une erreur interne est survenue',
            error: error.message
        })
    }
};

export const GetAllBus = async(req, res) => {
    try {
        const Bus = await serviceBus.GetAllBus();

        res.status(200).json({
            message: "Liste des Bus",
            Bus: Bus
        })
    } catch(error) {
        res.status(500).json({
            message: "Une erreur interner est survenue, veuillez réessayer plutard"
        });
    }
};

export const GetBusByID = async(req, res) => {
    try {
        const {id} = Idvalidation.parse(req.params);
        const Bus = await serviceBus.GetBusByID(id);

        res.status(200).json({
            message: 'Bus trouvé',
            Bus: Bus
        })
    } catch(error) {
        if(error.name === "ZodError") {
            return res.status(400).json({
                message: 'Identifiant invalide !'
            })
        }
        if(error.message === "Aucun Bus trouvé") {
            return res.status(404).json({
                message: "Aucun Bus trouvé"
            })
        }
        return res.status(500).json({
            message: "Une erreur interner est survenue"
        });
    }
};

export const UpdateBus = async(req, res) => {
    try {
        const {id} = Idvalidation.parse(req.params);
        const dataValidation = BusSchema.parse(req.body);

        const Bus = await serviceBus.UpdateBus({...dataValidation, id});

        res.status(200).json({
            message: `Modification terminée avec succès !`,
            Bus: Bus
        })
    } catch(error) {
        if(error.name === "ZodError") {
            return res.status(400).json({
                errors: error.issues.map((issue) => ({
                    message: issue.message
                }))
            })
        }
        if(error.message === "Aucun Bus trouvé") {
            return res.status(404).json({
                message: "Aucun bus trouvé"
            })
        }
        return res.status(500).json({
            message: "Une erreur interne est survenue. Veuillez réessayer plutard"
        })
    }
};

export const DeleteBus = async(req, res) => {
    try {
        const {id} = Idvalidation.parse(req.params);

        const Bus = await serviceBus.DeleteBus(id);

        res.status(200).json({
            message: `Le bus ${id} a été supprimé`
        })
    } catch (error) {
        if(error.name === "ZodError") {
            return res.status(400).json({
                message: "Identifiant invalide"
            })
        }
        if(error.message === "Aucun Bus trouvé") {
            return res.status(404).json({
                message: "Aucun bus trouvé"
            })
        }
        return res.status(500).json({
            message: "Une erreur interne est survenue, veuillez réesaayer plutard"
        })
    }
};