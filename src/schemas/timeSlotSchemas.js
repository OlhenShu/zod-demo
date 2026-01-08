import { z } from "zod";

export const TimeSlotSchema = z.object({
    id: z.string().min(1),
    userId: z.string().optional(),
    start: z.string().datetime(),
    end: z.string().datetime(),
    available: z.boolean(),
});

export const TimeSlotsResponseSchema = z.array(TimeSlotSchema);
