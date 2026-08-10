import { Logo } from '@/components/Logo';
import { Card, CardHeader, CardTitle, CardContent } from '@/components/kit/Card';

export function AuthCard({ title, children }) {
    return (
        <Card className="w-full max-w-sm">
            <CardHeader className="items-center gap-2 text-center">
                <Logo iconClassName="h-9 w-9" textClassName="text-lg" />
                <CardTitle className="pt-2 text-xl">{title}</CardTitle>
            </CardHeader>
            <CardContent>{children}</CardContent>
        </Card>
    );
}