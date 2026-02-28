import { useState, useEffect } from "react";
import { getActivePhoneNumber, PhoneRoute } from "@/utils/phoneRouting";

/**
 * Returns the active phone number and updates it precisely
 * at the moment the opening/closing hour boundary is crossed.
 */
const useActivePhone = (): PhoneRoute => {
    const [activePhone, setActivePhone] = useState<PhoneRoute>(getActivePhoneNumber());

    useEffect(() => {
        let timeout: ReturnType<typeof setTimeout>;

        const schedule = () => {
            setActivePhone(getActivePhoneNumber());

            const now = new Date();
            const currentMinutes = now.getHours() * 60 + now.getMinutes();
            const currentSeconds = now.getSeconds();
            const currentMs = now.getMilliseconds();

            const openingTime = 8 * 60;  // 08:00
            const closingTime = 15 * 60; // 15:00

            // Find next boundary in minutes
            let nextBoundaryMinutes: number;
            if (currentMinutes < openingTime) {
                nextBoundaryMinutes = openingTime;
            } else if (currentMinutes < closingTime) {
                nextBoundaryMinutes = closingTime;
            } else {
                // After closing, next boundary is opening tomorrow
                nextBoundaryMinutes = openingTime + 24 * 60;
            }

            const minutesUntilBoundary = nextBoundaryMinutes - currentMinutes;
            const msUntilBoundary =
                minutesUntilBoundary * 60 * 1000 - currentSeconds * 1000 - currentMs + 500; // +500ms buffer

            timeout = setTimeout(schedule, msUntilBoundary);
        };

        schedule();
        return () => clearTimeout(timeout);
    }, []);

    return activePhone;
};

export default useActivePhone;
