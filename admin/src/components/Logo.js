export function LogoMark({ className = 'h-8 w-8', ...props }) {
    return (
        <svg viewBox="0 0 32 32" className={className} aria-hidden="true" {...props}>
            <rect x="2" y="2" width="28" height="28" rx="8" fill="var(--foreground)" />
            <polygon points="22,2 30,2 30,10" fill="var(--background)" />
            <polygon points="13,10 13,22 23,16" fill="var(--background)" />
        </svg>
    );
}

export function Logo({ className = '', iconClassName = 'h-8 w-8', textClassName = 'text-lg' }) {
    return (
        <span className={`inline-flex items-center gap-2 ${className}`}>
            <LogoMark className={iconClassName} />
            <span className={`font-semibold tracking-tight lowercase ${textClassName}`}>
                vodbox
            </span>
        </span>
    );
}
