import AuthShell from '@/features/auth/AuthShell';
import LoginForm from '@/features/auth/LoginForm';

export default function LoginPage() {
    return (
        <AuthShell
            title="Welcome back"
            description="Sign in to continue your PixelMart journey."
            footerText="Don't have an account?"
            footerLinkText="Create account"
            footerLink="/register"
        >
            <LoginForm />
        </AuthShell>
    );
}
