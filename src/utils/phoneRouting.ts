// Phone routing logic based on time of day
// During opening hours (08:00-15:00): Regular phone number
// After hours (15:01-07:59): Anders' phone number

export interface PhoneRoute {
    number: string;
    displayName: string;
    description: string;
}

/**
 * Determines which phone number to display based on current time
 * @returns PhoneRoute object with the appropriate phone number and details
 */
export const getActivePhoneNumber = (): PhoneRoute => {
    const now = new Date();
    const hours = now.getHours();
    const minutes = now.getMinutes();

    // Convert current time to minutes since midnight for easier comparison
    const currentTimeInMinutes = hours * 60 + minutes;

    // Opening hours: 08:00 (480 minutes) to 15:00 (900 minutes)
    const openingTime = 8 * 60; // 08:00
    const closingTime = 15 * 60; // 15:00

    // Check if current time is within opening hours
    const isOpeningHours = currentTimeInMinutes >= openingTime && currentTimeInMinutes <= closingTime;

    if (isOpeningHours) {
        // Regular business hours - use main phone number
        return {
            number: "+45 22 93 99 29",
            displayName: "A Tagpap",
            description: "Ring til os i åbningstiden"
        };
    } else {
        // After hours - use Anders' phone number
        return {
            number: "+45 22 39 20 27",
            displayName: "Anders Sabransky",
            description: "Udenfor åbningstid - ring til Anders direkte"
        };
    }
};

/**
 * Checks if current time is within opening hours
 * @returns boolean indicating if it's currently opening hours
 */
export const isOpeningHours = (): boolean => {
    const now = new Date();
    const hours = now.getHours();
    const minutes = now.getMinutes();
    const currentTimeInMinutes = hours * 60 + minutes;

    const openingTime = 8 * 60; // 08:00
    const closingTime = 15 * 60; // 15:00

    return currentTimeInMinutes >= openingTime && currentTimeInMinutes <= closingTime;
};
