
import {z} from "zod"
const nitinInput = z.object({
    name: z.string()
});

export type nitinInputType = z.infer<typeof nitinInput>;