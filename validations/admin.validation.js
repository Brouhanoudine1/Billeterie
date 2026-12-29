import {z} from 'zod';


const adminSchema = z.object({
    admin_name: z.string({
        error: "La valeur saisi au niveau de nom est incorrect"
    }).trim().min(1, {
        error: "Le nom doit contenir au moins 1 caractère"
    }),
    email_admin: z.string().trim().email({
        error: "Le mail saisi est invalide"
    }),
    admin_role: z.string().trim().min(1, {
        error: "Le champs role doit contenir au moins 1 caractère"
    }).default("admin"),
    status: z.enum(['Active','Inactive']).default('Active')
});

export default adminSchema;