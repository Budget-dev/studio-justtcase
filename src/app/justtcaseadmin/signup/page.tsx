'use client';

import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from '@/components/ui/form';
import { Input } from '@/components/ui/input';
import { useAuth, useUser, initiateEmailSignUp } from '@/firebase';
import { useRouter } from 'next/navigation';
import { useEffect } from 'react';
import { Logo } from '@/components/logo';
import { useToast } from '@/hooks/use-toast';

const ADMIN_EMAIL = 'thejusttcase@gmail.com';

const signUpSchema = z.object({
  password: z.string().min(6, { message: 'Password must be at least 6 characters.' }),
  confirmPassword: z.string(),
}).refine((data) => data.password === data.confirmPassword, {
  message: "Passwords don't match",
  path: ["confirmPassword"],
});


type SignUpFormValues = z.infer<typeof signUpSchema>;


export default function AdminSignUpPage() {
    const auth = useAuth();
    const { user, isUserLoading } = useUser();
    const router = useRouter();
    const { toast } = useToast();

    const form = useForm<SignUpFormValues>({
        resolver: zodResolver(signUpSchema),
        defaultValues: {
            password: '',
            confirmPassword: '',
        },
    });

    useEffect(() => {
        // If an admin user is already logged in, redirect them to the dashboard.
        if (!isUserLoading && user && user.email === ADMIN_EMAIL) {
            router.push('/justtcaseadmin');
        }
    }, [user, isUserLoading, router]);

    const onSignUp = (data: SignUpFormValues) => {
        if (auth) {
            // Use the existing email signup function with the admin email.
            initiateEmailSignUp(auth, ADMIN_EMAIL, data.password, 'JustCase Admin');
        }
    };
    
    if (isUserLoading || (user && user.email === ADMIN_EMAIL)) {
        return <div className="h-screen flex items-center justify-center">Loading...</div>;
    }

    return (
        <div className="min-h-screen flex items-center justify-center bg-muted/40 p-4">
            <Card className="w-full max-w-sm">
                <CardHeader className="text-center">
                    <Logo className="justify-center mb-2"/>
                    <CardTitle className="font-headline text-2xl">Admin Account Setup</CardTitle>
                    <CardDescription>Create the password for the admin account.</CardDescription>
                </CardHeader>
                <CardContent>
                    <Form {...form}>
                        <form onSubmit={form.handleSubmit(onSignUp)} className="space-y-4">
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
                             <FormField
                                control={form.control}
                                name="confirmPassword"
                                render={({ field }) => (
                                    <FormItem>
                                        <FormLabel>Confirm Password</FormLabel>
                                        <FormControl>
                                            <Input type="password" {...field} placeholder="••••••••" />
                                        </FormControl>
                                        <FormMessage />
                                    </FormItem>
                                )}
                            />
                            <Button type="submit" className="w-full" disabled={form.formState.isSubmitting}>
                                {form.formState.isSubmitting ? 'Creating Account...' : 'Create Admin Account'}
                            </Button>
                        </form>
                    </Form>
                     <div className="mt-4 text-center text-sm">
                        <Link href="/justtcaseadmin/login" className="underline text-muted-foreground hover:text-primary">
                            Already have an account? Sign in.
                        </Link>
                    </div>
                </CardContent>
            </Card>
        </div>
    );
}
