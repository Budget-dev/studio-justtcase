'use client';

import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from '@/components/ui/form';
import { Input } from '@/components/ui/input';
import { useAuth, useUser, initiateEmailSignIn } from '@/firebase';
import { useRouter } from 'next/navigation';
import { useEffect } from 'react';
import { Logo } from '@/components/logo';
import { ShieldAlert } from 'lucide-react';

const ADMIN_EMAIL = 'thejusttcase@gmail.com';

const loginSchema = z.object({
  email: z.string().email(),
  password: z.string().min(1, { message: 'Password is required.' }),
});

type LoginFormValues = z.infer<typeof loginSchema>;


export default function AdminLoginPage() {
    const auth = useAuth();
    const { user, isUserLoading } = useUser();
    const router = useRouter();

    const form = useForm<LoginFormValues>({
        resolver: zodResolver(loginSchema),
        defaultValues: {
            email: ADMIN_EMAIL,
            password: '',
        },
    });

    useEffect(() => {
        if (!isUserLoading && user) {
            if (user.email === ADMIN_EMAIL) {
                router.push('/justtcaseadmin');
            }
        }
    }, [user, isUserLoading, router]);

    const onLogin = (data: LoginFormValues) => {
        if (auth) {
            initiateEmailSignIn(auth, data.email, data.password);
        }
    };
    
    if (isUserLoading || (user && user.email === ADMIN_EMAIL)) {
        return <div className="h-screen flex items-center justify-center">Loading...</div>;
    }

    if(user && user.email !== ADMIN_EMAIL) {
        return (
             <div className="min-h-screen flex items-center justify-center bg-muted/40 p-4">
                <Card className="w-full max-w-sm text-center">
                    <CardHeader>
                        <ShieldAlert className="mx-auto h-12 w-12 text-destructive" />
                        <CardTitle className="font-headline text-2xl">Access Denied</CardTitle>
                        <CardDescription>This account is not authorized for the admin panel.</CardDescription>
                    </CardHeader>
                    <CardContent>
                         <Button onClick={() => auth?.signOut()} variant="destructive">
                            Sign Out and Go to Homepage
                        </Button>
                    </CardContent>
                </Card>
            </div>
        )
    }

    return (
        <div className="min-h-screen flex items-center justify-center bg-muted/40 p-4">
            <Card className="w-full max-w-sm">
                <CardHeader className="text-center">
                    <Logo className="justify-center mb-2"/>
                    <CardTitle className="font-headline text-2xl">Admin Panel Login</CardTitle>
                    <CardDescription>Sign in to manage your store.</CardDescription>
                </CardHeader>
                <CardContent>
                    <Form {...form}>
                        <form onSubmit={form.handleSubmit(onLogin)} className="space-y-4">
                            <FormField
                                control={form.control}
                                name="email"
                                render={({ field }) => (
                                    <FormItem>
                                        <FormLabel>Email</FormLabel>
                                        <FormControl>
                                            <Input {...field} readOnly className="text-muted-foreground" />
                                        </FormControl>
                                        <FormMessage />
                                    </FormItem>
                                )}
                            />
                             <FormField
                                control={form.control}
                                name="password"
                                render={({ field }) => (
                                    <FormItem>
                                        <FormLabel>Password</FormLabel>
                                        <FormControl>
                                            <Input type="password" {...field} placeholder="••••••••" />
                                        </FormControl>
                                        <FormMessage />
                                    </FormItem>
                                )}
                            />
                            <Button type="submit" className="w-full" disabled={form.formState.isSubmitting}>
                                {form.formState.isSubmitting ? 'Signing In...' : 'Sign In'}
                            </Button>
                        </form>
                    </Form>
                    <div className="mt-4 text-center text-sm">
                        <Link href="/justtcaseadmin/signup" className="underline text-muted-foreground hover:text-primary">
                            First-time setup? Create admin password.
                        </Link>
                    </div>
                </CardContent>
            </Card>
        </div>
    );
}
