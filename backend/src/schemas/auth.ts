import { z } from 'zod';

export const RoleEnum = z.enum([
    'Super Admin',
    'Crew Manager',
    'Compliance Officer',
    'Master',
    'Port Authority',
    'Crew Agency',
    'Fleet Operations',
    'Seafarer',
    'HR Coordinator'
]);

export const RegistrationSchema = z.object({
    email: z.string().email(),
    password: z.string().min(8),
    role: RoleEnum,
    firstName: z.string().min(2),
    lastName: z.string().min(2),
    rank: z.string().min(2),
    nationality: z.string().min(2)
});

export const LoginSchema = z.object({
    email: z.string().email(),
    password: z.string()
});

export type RegistrationInput = z.infer<typeof RegistrationSchema>;
export type LoginInput = z.infer<typeof LoginSchema>;
export type UserRole = z.infer<typeof RoleEnum>;
