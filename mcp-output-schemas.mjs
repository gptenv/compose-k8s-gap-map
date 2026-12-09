import { z } from 'zod';
export const comparisonOutputs = { map_compose_kubernetes_gaps: z.record(z.string(), z.json()) };
