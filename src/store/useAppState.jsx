import { useRef, useState } from "react"

const STORAGE_KEY = "pms_app_state";

const defaultState = {
    meta: {
        version: 1,
        lastUpdated: Date.now()
    },
    projects: { byId: {}, allIds: [] },
    tasks: { byId: {}, allIds: [] },
    subtasks: { byId: {}, allIds: [] }
};

export default function useAppState() {
    const [state, setState] = useState(defaultState);

    const hasHydrated = useRef(false);

    useEffect(() => {
        const stored = localStorage.getItem(STORAGE_KEY);
        if (!stored) return;

        try {
            const parsed = JSON.parse(stored);
            setState(parsed);
        } catch (error) {
            console.error.warn("Invalid localStorage data, using default state");
        }

        hasHydrated.current = true;

    }, [])

    useEffect(() => {
        if (!hasHydrated.current) return;

        localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    }, [state])

    return (
        state,
        setState
    );
}

