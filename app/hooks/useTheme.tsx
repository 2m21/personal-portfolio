import { useState, useEffect } from "react";

export function useTheme() {

    const [theme, setTheme] = useState('light');
    useEffect(() => {
        document.documentElement.setAttribute('data-theme', theme)
    }, [theme]);

    const onToggleDark = () => {
        if (theme === 'light') {
            setTheme('dark');
        }
    }

    const onToggleLight = () => {
        if (theme === 'dark') {
            setTheme('light');
        }
    }

    const isDarkTheme : boolean = theme === 'dark';

    return { onToggleDark, onToggleLight, isDarkTheme };
}