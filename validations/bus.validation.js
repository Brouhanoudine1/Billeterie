import { z } from 'zod';

const BusSchema = z.object({
    registrer_number: z.string().trim().min(1, {
        error: "Registration number is required"
    }).max(9, {
        error: "Registration number cannot exceed 9 characters"
    }),

    capacity: z.number({
        error: "Invalid capacity"
    }).int({
        error: "Capacity must be an integer"
    }).positive({
        error: "Capacity must be positive"
    }),

    status: z.enum(["available", "in_use", "maintenance"]).default("available")
});

export default BusSchema;