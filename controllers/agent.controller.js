import { ServiceAgent } from "../services/agent.service.js";
import AgentSchema from "../validations/agent.validation.js";
import { Idvalidation } from "../validations/agent.validation.js";

export const CreateAgent = async (req, res) => {
    try {
        const ValidatedData = AgentSchema.parse(req.body);
        const Agent = await ServiceAgent.CreateAgent(ValidatedData);

        res.status(201).json({
            message: "L'agent a été enregistré !",
            Agent: Agent
        });
    } catch (error) {
        if (error.name === 'ZodError') {
            return res.status(400).json({
                message: "Validation error",
                errors: error.issues.map((issue) => ({
                    field: issue.path[0],
                    message: issue.message
                }))
            });
        }
        console.error(error);
        res.status(500).json({
            message: 'Internal server error'
        });
    }
};

export const GetAllAgents = async (req, res) => {
    try {
        const agents = await ServiceAgent.GetAllAgents();

        res.status(200).json({
            message: 'Liste des agents',
            Agents: agents
        });
    } catch (error) {
        res.status(400).json({
            message: error.message
        });
    }
};
export const GetAgentByID = async (req, res) => {
    try {
        const { id } = Idvalidation.parse(req.params);
        const agent = await ServiceAgent.GetAgentByID(id);

        res.status(200).json({
            message: "Agent trouvée !",
            Agent: agent
        });
    } catch (error) {
        if (error.name === 'ZodError') {
            res.status(400).json({
                messsage: "Identifiant invalide"
            })
        }

        res.status(404).json({
            message: error.message
        });
    }
};
export const UpdateAgent = async (req, res) => {
    try {

        const { id } = Idvalidation.parse(req.params);
        const AgentValidation = AgentSchema.parse(req.body);
        const Agent = await ServiceAgent.UpdateAgent({
            ...AgentValidation,
            id
        });

        res.status(200).json({
            message: `Les informations de l'agent ${id} ont été modifiées`,
            Agent: Agent
        });
    } catch (error) {
        if (error.name === 'ZodError') {
            return res.status(400).json({
                errors: error.issues.map((issue) => ({
                    message: issue.message
                }))
            })
        }
        res.status(404).json({
            message: "Aucun agent trouvé"
        });
    }
};

export const DeleteAgent = async(req, res) =>  {
    try {
        const {id} = Idvalidation.parse(req.params);
        const Agent = await ServiceAgent.DeleteAgent(id);

        res.status(203).json({
            message: `L'agent ${id} a été supprimé !`
        });
    } catch(error) {
        if(error.name === "ZodError") {
            return res.status(400).json({
                message: "Identifiant invalide"
            });
        }
        res.status(404).json({
            message: error.message
        });
    }
}