const HOSTS = ['youtube.com', 'www.youtube.com', 'm.youtube.com', 'music.youtube.com'];

// Return the video id of a YouTube URL, or null
const getYoutubeId = (input) => {
    let url;
    try {
        url = new URL(input);
    } catch {
        return null;
    }
    if (!['http:', 'https:'].includes(url.protocol)) return null;

    let id = null;
    if (url.hostname === 'youtu.be') {
        id = url.pathname.split('/')[1];
    } else if (HOSTS.includes(url.hostname)) {
        const [, first, second] = url.pathname.split('/');
        if (first === 'watch') id = url.searchParams.get('v');
        else if (['shorts', 'live', 'embed'].includes(first)) id = second;
    }
    return /^[\w-]{11}$/.test(id || '') ? id : null;
}

module.exports = { getYoutubeId };
