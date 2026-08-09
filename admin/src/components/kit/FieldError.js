export function FieldError({ messages }) {
    if (!messages || messages.length === 0) {
        return null;
    }

    return <p className="mt-1 text-sm text-destructive">{messages[0]}</p>;
}