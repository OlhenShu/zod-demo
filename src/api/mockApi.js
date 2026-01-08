export async function fetchTimeSlots() {
    await new Promise((r) => setTimeout(r, 400));

    return [
        { id: "s1", start: "2026-01-10T09:00:00Z", end: "2026-01-10T09:30:00Z", available: true },
        { id: "s2", start: "2026-01-10T10:00:00Z", end: "2026-01-10T10:30:00Z", available: true },
        { id: "s3", start: "2026-01-10T11:00:00Z", end: "2026-01-10T11:30:00Z", available: false },
    ];
}
