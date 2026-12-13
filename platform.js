// Which build suits the visiting device. Kept free of the DOM so it can be tested with node.

/** @returns {'windows'|'android'|'mac'|'ipad'|'iphone'|'linux'|'chromeos'|'unknown'} */
export function detectPlatform({ userAgent = '', maxTouchPoints = 0 } = {}) {
    const ua = userAgent.toLowerCase();
    if (ua.includes('android')) return 'android';
    if (ua.includes('iphone') || ua.includes('ipod')) return 'iphone';
    // iPadOS Safari calls itself a Mac; only the iPad has several touch points.
    if (ua.includes('ipad') || (ua.includes('macintosh') && maxTouchPoints > 1)) return 'ipad';
    if (ua.includes('macintosh')) return 'mac';
    if (ua.includes('windows')) return 'windows';
    if (ua.includes('cros')) return 'chromeos';
    if (ua.includes('linux')) return 'linux';
    return 'unknown';
}

/** The sky behind the page for a local hour (0-23); the same hours as the app's cockpit. */
export function skyAt(hour) {
    if (hour >= 5 && hour <= 7) return 'dawn';
    if (hour >= 8 && hour <= 16) return 'day';
    if (hour >= 17 && hour <= 19) return 'dusk';
    return 'night';
}

/** Set to true once the Google Play listing is publicly visible; the page cannot find that out itself. */
export const playListed = false;
export const playUrl = 'https://play.google.com/store/apps/details?id=app.menin.client';

/** The release files people can download here, by platform. Android is the signed APK; Google Play is an alternative. */
export const downloads = {
    // The zip is how 0.2.0 shipped; later releases have the installer.
    windows: /^Menin-[\d.]+-windows-x64(-setup\.exe|\.zip)$/,
    android: /^Menin-[\d.]+-android-signed\.apk$/,
};

/** The SHA-256 GitHub computed for an uploaded file ("sha256:<hex>"), or null when it gives none. */
export function assetSha256(asset) {
    const match = /^sha256:([0-9a-f]{64})$/i.exec(asset?.digest ?? '');
    return match ? match[1].toLowerCase() : null;
}

/** The Android signing certificate fingerprint the release notes carry, or null. */
export function signingCertSha256(release) {
    const match = /Android signing certificate SHA-256:\s*`?((?:[0-9A-F]{2}:){31}[0-9A-F]{2})`?/i.exec(release?.body ?? '');
    return match ? match[1].toUpperCase() : null;
}

export function findAsset(release, platform) {
    const pattern = downloads[platform];
    return pattern ? (release?.assets ?? []).find(asset => pattern.test(asset.name)) ?? null : null;
}
