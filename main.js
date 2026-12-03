import { detectPlatform, downloads, findAsset } from './platform.js';

const repository = 'aidilumarov/menin-releases';
const names = { windows: 'Windows', android: 'Android', mac: 'macOS', ipad: 'iPad', iphone: 'iPhone', linux: 'Linux', chromeos: 'ChromeOS' };
const unavailable = {
    mac: 'There is no macOS download yet.',
    ipad: 'There is no iPad download yet.',
    iphone: 'There is no iPhone version.',
    linux: 'There is no Linux version.',
    chromeos: 'There is no ChromeOS version.',
};

const platform = detectPlatform(navigator);
const primary = document.getElementById('primary');
const note = document.getElementById('primary-note');

// Say what we can before the network answers.
if (platform in downloads) {
    primary.textContent = `Download for ${names[platform]}`;
    document.querySelector(`[data-platform="${platform}"]`).classList.add('yours');
} else if (platform in unavailable) {
    primary.textContent = 'See all downloads';
    note.textContent = `${unavailable[platform]} Menin runs on Windows and Android.`;
}

async function latestRelease() {
    const response = await fetch(`https://api.github.com/repos/${repository}/releases/latest`,
        { headers: { Accept: 'application/vnd.github+json' } });
    if (response.status === 404) return null;
    if (!response.ok) throw new Error(`GitHub answered ${response.status}`);
    return response.json();
}

const megabytes = bytes => `${Math.round(bytes / 1048576)} MB`;

try {
    const release = await latestRelease();
    const version = release?.tag_name?.replace(/^v/, '');
    for (const key of Object.keys(downloads)) {
        const card = document.querySelector(`[data-platform="${key}"]`);
        const link = card.querySelector('a.get');
        const asset = findAsset(release, key);
        if (!asset) {
            link.removeAttribute('href');
            link.setAttribute('aria-disabled', 'true');
            link.textContent = 'Not released yet';
            continue;
        }
        link.href = asset.browser_download_url;
        card.querySelector('.meta').textContent = `Version ${version}, ${megabytes(asset.size)}`;
        if (key === platform) {
            primary.href = asset.browser_download_url;
            note.textContent = `Version ${version}, ${megabytes(asset.size)}. Free.`;
        }
    }
    if (platform in downloads && !findAsset(release, platform)) {
        primary.textContent = 'See all downloads';
        note.textContent = `The ${names[platform]} download is not released yet.`;
    }
} catch {
    // Rate limit or no connection: the links already point at the releases page.
    note.textContent ||= 'Downloads open on GitHub.';
}
