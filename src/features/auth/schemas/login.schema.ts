import { z } from 'zod';

export const login_form_schema = z.object({
  email: z.string({ error: 'Email is required' }).email({ error: 'Invalid email address' }),
  password: z
    .string({ error: 'Password is required' })
    .min(8, { error: 'Password must be at least 8 characters long' }),
});

export type login_form_value = z.infer<typeof login_form_schema>;
