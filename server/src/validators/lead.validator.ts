import { z } from 'zod';

export const createLeadSchema = z.object({
  body: z.object({
    name: z.string().min(1, 'Name is required'),
    email: z.string().email('Invalid email format'),
    status: z.enum(['New', 'Contacted', 'Qualified', 'Lost'] as const).optional(),
    source: z.enum(['Website', 'Instagram', 'Referral'] as const),
    assignedTo: z.string().optional(),
  }),
});

export const updateLeadSchema = z.object({
  body: z.object({
    name: z.string().optional(),
    email: z.string().email('Invalid email format').optional(),
    status: z.enum(['New', 'Contacted', 'Qualified', 'Lost'] as const).optional(),
    source: z.enum(['Website', 'Instagram', 'Referral'] as const).optional(),
    assignedTo: z.string().optional(),
  }),
});
