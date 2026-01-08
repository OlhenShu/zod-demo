import {useEffect, useMemo, useState} from "react";
import {useForm} from "react-hook-form";
import {zodResolver} from "@hookform/resolvers/zod";

import {fetchTimeSlots} from "./api/mockApi";
import {TimeSlotsResponseSchema} from "./schemas/timeSlotSchemas";
import {createBookingSchema} from "./schemas/bookingSchema";
import ErrorMessage from "./components/ErrorMessage";
import GlobalError from "./components/GlobalError";

function formatSlot(slot) {
    return `${slot.start} → ${slot.end}${slot.available ? "" : " (unavailable)"}`;
}

export default function BookingForm() {
    const [slots, setSlots] = useState([]);
    const [slotsError, setSlotsError] = useState("");


    const formSchema = useMemo(() => createBookingSchema(slots), [slots]);

    const {
        register,
        handleSubmit,
        formState: {errors, isSubmitting},
        reset,
    } = useForm({
        resolver: zodResolver(formSchema),
        mode: "onBlur",
        defaultValues: {
            name: "",
            email: "",
            phone: "",
            slotId: "",
            comments: "",
        },
    });

    const loadSlots = async () => {
        setSlotsError("");
        try {
            const raw = await fetchTimeSlots();

            const parsed = TimeSlotsResponseSchema.safeParse(raw);
            if (!parsed.success) {
                setSlotsError("Server returned invalid time slots data");
                return;
            }

            setSlots(parsed.data.filter((s) => s.available));
        } catch (e) {
            setSlotsError("Failed to load time slots");
        }
    };

    useEffect(() => {
        void loadSlots();
    }, []);

    const onSubmit = async (data) => {

        alert(JSON.stringify(data, null, 2));
        reset();
    };

    return (
        <div className="container">
            <form onSubmit={handleSubmit(onSubmit)} className="booking-form">
                <h2 className="form-title">Book your appointment</h2>

                <GlobalError message={slotsError} onRetry={loadSlots} />

                <div className="form-group">
                    <label>Full Name</label>
                    <input {...register("name")} placeholder="John Doe" />
                    <ErrorMessage error={errors.name} />
                </div>

                <div className="form-group">
                    <label>Email Address</label>
                    <input {...register("email")} placeholder="john@example.com" />
                    <ErrorMessage error={errors.email} />
                </div>

                <div className="form-group">
                    <label>Phone Number</label>
                    <input {...register("phone")} placeholder="+380123456789" />
                    <ErrorMessage error={errors.phone} />
                </div>

                <div className="form-group">
                    <label>Preferred Time Slot</label>
                    <select {...register("slotId")} disabled={slots.length === 0}>
                        <option value="">-- select a time slot --</option>
                        {slots.map((s) => (
                            <option key={s.id} value={s.id}>
                                {formatSlot(s)}
                            </option>
                        ))}
                    </select>
                    <ErrorMessage error={errors.slotId} />
                </div>

                <div className="form-group">
                    <label>Additional Comments</label>
                    <textarea {...register("comments")} placeholder="Anything else we should know?" rows={3} />
                    <ErrorMessage error={errors.comments} />
                </div>

                <button type="submit" className="submit-button" disabled={isSubmitting || slots.length === 0}>
                    {isSubmitting ? "Submitting..." : "Confirm Booking"}
                </button>
            </form>
        </div>
    );
}
