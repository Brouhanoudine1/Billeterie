import { z } from 'zod';


const AgentSchema = z.object({
    firstname: z.string().trim().min(1, {
        message: "Le nom doit être renseigner"
    }),

    lastname: z.string().trim().optional(),

    phone: z.string().min(8, {
        message: "Le numéro de télephone doit contenir au moins caractères"
    }).trim(),
    
    email: z.string().trim().email({
        message: "Adresse mail invalide"
    }),
    status: z.enum(['Active','Inactive']).default('Active')
});

export const Idvalidation = z.object({
    id: z.coerce.number({
        error: "Identifiant invalide"
    }).int({
        message: "Identifiant invalide"
    }).positive({
        message: "L'identifiant doit être une valeur positive !"
    })
});
export default AgentSchema;