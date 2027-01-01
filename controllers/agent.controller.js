
import { ServiceAgent } from "../services/agent.service.js";
import AgentSchema, { Idvalidation } from "../validations/agent.validation.js";

// Create Agent
export const CreateAgent = async (req, res) => {
    try {
        const ValidatedData = AgentSchema.parse(req.body);
        const Agent = await ServiceAgent.CreateAgent(ValidatedData);

        return res.status(201).json({
            message: "L'agent a été enregistré avec succès.",
            Agent
        });

    } catch (error) {
        if (error.name === "ZodError") {
            return res.status(400).json({
                message: "Données invalides.",
                errors: error.issues.map((issue) => ({
                    field: issue.path[0],
                    message: issue.message
                }))
            });
        }

        if (
            error.message === "Ce numéro de téléphone est déjà utilisé." ||
            error.message === "Cette adresse e-mail est déjà utilisée."
        ) {
            return res.status(409).json({
                message: error.message
            });
        }

        console.error(error);

        return res.status(500).json({
            message: "Une erreur interne est survenue."
        });
    }
};

// Get All Agents
export const GetAllAgents = async (req, res) => {
    try {
        const agents = await ServiceAgent.GetAllAgents();

        return res.status(200).json({
            message: "Liste des agents.",
            Agents: agents
        });

    } catch (error) {
        console.error(error);

        return res.status(500).json({
            message: "Une erreur interne est survenue."
        });
    }
};

// Get Agent By ID
export const GetAgentByID = async (req, res) => {
    try {
        const { id } = Idvalidation.parse(req.params);
        const agent = await ServiceAgent.GetAgentByID(id);

        return res.status(200).json({
            message: "Agent trouvé.",
            Agent: agent
        });

    } catch (error) {
        if (error.name === "ZodError") {
            return res.status(400).json({
                message: "Identifiant invalide."
            });
        }

        if (error.message === "Aucun agent trouvé.") {
            return res.status(404).json({
                message: error.message
            });
        }

        console.error(error);

        return res.status(500).json({
            message: "Une erreur interne est survenue."
        });
    }
};

// Update Agent
export const UpdateAgent = async (req, res) => {
    try {
        const { id } = Idvalidation.parse(req.params);
        const AgentValidation = AgentSchema.parse(req.body);

        const Agent = await ServiceAgent.UpdateAgent({
            ...AgentValidation,
            id
        });

        return res.status(200).json({
            message: `Les informations de l'agent ${id} ont été modifiées.`,
            Agent
        });

    } catch (error) {
        if (error.name === "ZodError") {
            return res.status(400).json({
                errors: error.issues.map((issue) => ({
                    message: issue.message
                }))
            });
        }

        if (error.message === "Aucun agent trouvé.") {
            return res.status(404).json({
                message: error.message
            });
        }

        if (
            error.message === "Ce numéro de téléphone ou cette adresse e-mail est déjà utilisé."
        ) {
            return res.status(409).json({
                message: error.message
            });
        }

        console.error(error);

        return res.status(500).json({
            message: "Une erreur interne est survenue."
        });
    }
};

// Delete Agent
export const DeleteAgent = async (req, res) => {
    try {
        const { id } = Idvalidation.parse(req.params);
        await ServiceAgent.DeleteAgent(id);

        return res.status(200).json({
            message: `L'agent ${id} a été supprimé avec succès.`
        });

    } catch (error) {
        if (error.name === "ZodError") {
            return res.status(400).json({
                message: "Identifiant invalide."
            });
        }

        if (error.message === "Aucun agent trouvé.") {
            return res.status(404).json({
                message: error.message
            });
        }

        console.error(error);

        return res.status(500).json({
            message: "Une erreur interne est survenue."
        });
    }
};
