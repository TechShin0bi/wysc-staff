import Cookies from "js-cookie";

export async function checkAuthWithCookie(
    cookieName: string,
    onExpiring?: () => Promise<boolean>
): Promise<boolean> {
    // 1. Read cookie
    const expiry = Cookies.get(cookieName);
    if (!expiry) return false;
    console.log("cookies _is ="+expiry);
    

    // 2. Parse cookie expiration time
    const expiresAt = new Date(expiry);
    if (isNaN(expiresAt.getTime())) return false;

    const now = new Date();
    const diffMs = expiresAt.getTime() - now.getTime();

    // 3. If expired → not authenticated
    if (diffMs <= 0) return false;

    // 4. If less than 30 min remaining
    const THIRTY_MIN = 30 * 60 * 1000;

    if (diffMs <= THIRTY_MIN && onExpiring) {
        const callbackResult = await onExpiring();
        return callbackResult === true;
    }

    // 5. Token valid normally
    return true;
}
