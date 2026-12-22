import AuthShell from '@/features/auth/AuthShell';
import RegisterForm from '@/features/auth/RegisterForm';

export default function RegisterPage() {
    return (
        <AuthShell
            title="Create your account"
            description="Join PixelMart and start exploring digital products."
            footerText="Already have an account?"
            footerLinkText="Sign in"
            footerLink="/login"
        >
            <RegisterForm />
        </AuthShell>
    );
}
