// Manages audio playback using Web Audio API

const audioContext = new (window.AudioContext || window.webkitAudioContext)();
const soundBuffers = {};

export async function loadSoundEffect(name, url) {
    try {
        const response = await fetch(url);
        const arrayBuffer = await response.arrayBuffer();
        const audioBuffer = await audioContext.decodeAudioData(arrayBuffer);
        soundBuffers[name] = audioBuffer;
    } catch (error) {
        console.error(`Error loading sound effect ${name} from ${url}:`, error);
    }
}

export function playSound(name) {
    const buffer = soundBuffers[name];
    if (!buffer) {
        console.warn(`Sound effect '${name}' not loaded.`);
        return;
    }
    const source = audioContext.createBufferSource();
    source.buffer = buffer;
    source.connect(audioContext.destination);
    source.start(0);
}