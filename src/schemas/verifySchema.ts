import {z} from "zod";

export const verifySchema = z.object({
    username: z.string().min(3).max(20),
    Code: z.string().length(6, 'Verification code must be exactly 6 characters long'),
});