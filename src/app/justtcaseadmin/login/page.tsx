'use client';

import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { useAuth, useUser, initiateGoogleSignIn } from '@/firebase';
import { useRouter } from 'next/navigation';
import { useEffect } from 'react';
import { Logo } from '@/components/logo';
import { ShieldAlert } from 'lucide-react';

const ADMIN_EMAIL = 'thejusttcase@gmail.com';

const GoogleIcon = (props: React.SVGProps<SVGSVGElement>) => (
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 48 48" width="24px" height="24px" {...props}>
        <path fill="#FFC107" d="M43.611,20.083H42V20H24v8h11.303c-1.649,4.657-6.08,8-11.303,8c-6.627,0-12-5.373-12-12s5.373-12,12-12c3.059,0,5.842,1.154,7.961,3.039l5.657-5.657C34.046,6.053,29.268,4,24,4C12.955,4,4,12.955,4,24s8.955,20,20,20s20-8.955,20-20C44,22.659,43.862,21.35,43.611,20.083z" />
        <path fill="#FF3D00" d="M6.306,14.691l6.571,4.819C14.655,15.108,18.961,12,24,12c3.059,0,5.842,1.154,7.961,3.039l5.657-5.657C34.046,6.053,29.268,4,24,4C16.318,4,9.656,8.337,6.306,14.691z" />
        <path fill="#4CAF50" d="M24,44c5.166,0,9.86-1.977,13.409-5.192l-6.19-5.238C29.211,35.091,26.715,36,24,36c-5.202,0-9.619-3.317-11.283-7.946l-6.522,5.025C9.505,39.556,16.227,44,24,44z" />
        <path fill="#1976D2" d="M43.611,20.083H42V20H24v8h11.303c-0.792,2.237-2.231,4.166-4.087,5.571l6.19,5.238C42.022,35.244,44,30.036,44,24C44,22.659,43.862,21.35,43.611,20.083z" />
    </svg>
);


export default function AdminLoginPage() {
    const auth = useAuth();
    const { user, isUserLoading } = useUser();
    const router = useRouter();

    useEffect(() => {
        // If a user is logged in...
        if (!isUserLoading && user) {
            // ... and it's the admin, redirect to the dashboard.
            if (user.email === ADMIN_EMAIL) {
                router.push('/justtcaseadmin');
            }
            // If it's a non-admin user, they stay on this page, which will show an access denied message.
        }
    }, [user, isUserLoading, router]);

    const handleGoogleSignIn = () => {
        if (auth) {
            initiateGoogleSignIn(auth);
        }
    };
    
    // While loading, or if the correct admin is logged in and redirecting, show loading.
    if (isUserLoading || (user && user.email === ADMIN_EMAIL)) {
        return <div className="h-screen flex items-center justify-center">Loading...</div>;
    }

    // If a non-admin user is logged in, show them an access denied message.
    if(user && user.email !== ADMIN_EMAIL) {
        return (
             <div className="min-h-screen flex items-center justify-center bg-muted/40 p-4">
                <Card className="w-full max-w-sm text-center">
                    <CardHeader>
                        <ShieldAlert className="mx-auto h-12 w-12 text-destructive" />
                        <CardTitle className="font-headline text-2xl">Access Denied</CardTitle>
                        <CardDescription>This account is not authorized to access the admin panel.</CardDescription>
                    </CardHeader>
                    <CardContent>
                         <Button onClick={() => auth?.signOut()} variant="destructive">
                            Sign Out
                        </Button>
                    </CardContent>
                </Card>
            </div>
        )
    }

    // If no user is logged in, show the Google Sign-In button.
    return (
        <div className="min-h-screen flex items-center justify-center bg-muted/40 p-4">
            <Card className="w-full max-w-sm">
                <CardHeader className="text-center">
                    <Logo className="justify-center mb-2"/>
                    <CardTitle className="font-headline text-2xl">Admin Panel Login</CardTitle>
                    <CardDescription>Sign in with your authorized Google account.</CardDescription>
                </CardHeader>
                <CardContent>
                    <Button onClick={handleGoogleSignIn} className="w-full" size="lg">
                        <GoogleIcon className="mr-2 h-5 w-5"/>
                        Sign in with Google
                    </Button>
                </CardContent>
            </Card>
        </div>
    );
}
