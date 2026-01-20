import { z } from "zod";

export const TodoSchema = z.object({
	id: z.uuid(),
	name: z.string().min(2, ""),
	status: z.enum(["COMPLETED", "PENDING"]),
	createdAt: z.date(),
	updatedAt: z.date(),
});
