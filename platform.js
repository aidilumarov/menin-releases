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

/** Set to true once the Google Play listing is publicly visible; the page cannot find that out itself. */
export const playListed = false;
export const playUrl = 'https://play.google.com/store/apps/details?id=app.menin.client';

/** The release files people can download here, by platform. Android comes from Google Play. */
export const downloads = {
    // The zip is how 0.2.0 shipped; later releases have the installer.
    windows: /^Menin-[\d.]+-windows-x64(-setup\.exe|\.zip)$/,
};

export function findAsset(release, platform) {
    const pattern = downloads[platform];
    return pattern ? (release?.assets ?? []).find(asset => pattern.test(asset.name)) ?? null : null;
}
