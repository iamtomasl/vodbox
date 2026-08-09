import { Alert as ShadcnAlert, AlertDescription } from '@/components/ui/alert';

export function Alert({ children, ...props }) {
    return (
        <ShadcnAlert {...props}>
            <AlertDescription>{children}</AlertDescription>
        </ShadcnAlert>
    );
}