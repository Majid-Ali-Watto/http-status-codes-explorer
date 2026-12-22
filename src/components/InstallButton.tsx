import { useEffect, useState } from 'react';

// Chromium-only event, not in the DOM types.
type InstallEvent = Event & { prompt: () => Promise<void> };

let installEvent: InstallEvent | null = null;
let notify = () => {};

// Listened at module level: the event fires once, possibly before the button mounts.
if (typeof window !== 'undefined') {
    window.addEventListener('beforeinstallprompt', (event) => {
        event.preventDefault();
        installEvent = event as InstallEvent;
        notify();
    });
}

export default function InstallButton() {
    const [available, setAvailable] = useState(false);

    useEffect(() => {
        notify = () => setAvailable(installEvent !== null);
        notify();
        return () => { notify = () => {}; };
    }, []);

    if (!available) return null;

    const install = async () => {
        // A prompt can only be used once.
        const event = installEvent;
        installEvent = null;
        notify();
        await event?.prompt();
    };

    return (
        <button type="button" onClick={install} className="min-h-11 rounded-lg bg-blue-700 px-3 text-sm font-semibold text-white hover:bg-blue-800">
            Install<span className="sr-only"> app</span>
        </button>
    );
}
