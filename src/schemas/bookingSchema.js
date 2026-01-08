import { z } from "zod";

export const createBookingSchema = (slots) => {
    return z
        .object({
            name: z.string().min(2, "Name must be at least 2 characters"),
            email: z.string().email("Email is invalid"),
            phone: z.string().regex(/^\+?[0-9]{10,15}$/, "Phone number must be between 10 and 15 digits"),
            slotId: z.string().min(1, "Please choose a time slot"),
            comments: z.string().max(500, "Comment is too long").optional(),
        })
        .superRefine((data, ctx) => {
            const slot = slots.find((s) => s.id === data.slotId);

            if (!slot) {
                ctx.addIssue({
                    code: "custom",
                    message: "Selected time slot does not exist",
                    path: ["slotId"],
                });
                return;
            }

            if (!slot.available) {
                ctx.addIssue({
                    code: "custom",
                    message: "Selected time slot is not available",
                    path: ["slotId"],
                });
            }
        });
};
