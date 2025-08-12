
'use client';

import { useState, useEffect } from 'react';
import { useFormStatus } from 'react-dom';
import { Button } from '@/components/ui/button';
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { login, signup } from '@/lib/auth';
import { Alert, AlertDescription, AlertTitle } from '@/components/ui/alert';
import { Loader2 } from 'lucide-react';
import { Logo } from '../icons/logo';
import { useToast } from '@/hooks/use-toast';
import { useRouter } from 'next/navigation';
import Link from 'next/link';

function SubmitButton({ children }: { children: React.ReactNode }) {
  const { pending } = useFormStatus();
  return (
    <Button type="submit" className="w-full" disabled={pending}>
      {pending && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}
      {children}
    </Button>
  );
}

export function LoginPage() {
  const { toast } = useToast();
  const router = useRouter();
  const [loginError, setLoginError] = useState<string | null>(null);
  const [signupError, setSignupError] = useState<string | null>(null);
  const [isMounted, setIsMounted] = useState(false);

  useEffect(() => {
    setIsMounted(true);
  }, []);

  const handleLogin = async (formData: FormData) => {
    setLoginError(null);
    try {
      await login(formData);
      toast({ title: "Login Successful", description: "Welcome back!"});
      router.push('/dashboard');
    } catch (error) {
      setLoginError((error as Error).message);
    }
  };

  const handleSignup = async (formData: FormData) => {
    setSignupError(null);
    try {
      await signup(formData);
      toast({ title: "Signup Successful", description: "Your store has been created."});
      router.push('/dashboard');
    } catch (error) {
      setSignupError((error as Error).message);
    }
  };

  if (!isMounted) {
    return (
        <div className="flex min-h-screen flex-col items-center justify-center bg-secondary/50 p-4">
            <Loader2 className="h-10 w-10 animate-spin text-primary" />
        </div>
    );
  }

  return (
     <div className="flex min-h-screen flex-col items-center justify-center bg-secondary/50 p-4">
        <div className="absolute top-4 left-4">
          <Button variant="ghost" asChild>
            <Link href="/">&larr; Back to Home</Link>
          </Button>
        </div>
        <div className="w-full max-w-md">
            <div className="flex justify-center mb-6">
                <Logo className="h-12 w-12" />
            </div>
            <Tabs defaultValue="login" className="w-full">
                <TabsList className="grid w-full grid-cols-2">
                    <TabsTrigger value="login">Login</TabsTrigger>
                    <TabsTrigger value="signup">Sign Up</TabsTrigger>
                </TabsList>
                <TabsContent value="login">
                    <Card>
                    <CardHeader>
                        <CardTitle>Login to your Store</CardTitle>
                        <CardDescription>Enter your credentials to access your dashboard.</CardDescription>
                    </CardHeader>
                    <form action={handleLogin}>
                        <CardContent className="space-y-4">
                        {loginError && (
                            <Alert variant="destructive">
                                <AlertTitle>Login Failed</AlertTitle>
                                <AlertDescription>{loginError}</AlertDescription>
                            </Alert>
                        )}
                        <div className="space-y-2">
                            <Label htmlFor="email">Email</Label>
                            <Input id="email" name="email" type="email" placeholder="m@example.com" required />
                        </div>
                        <div className="space-y-2">
                            <Label htmlFor="password">Password</Label>
                            <Input id="password" name="password" type="password" required />
                        </div>
                        </CardContent>
                        <CardFooter>
                            <SubmitButton>Login</SubmitButton>
                        </CardFooter>
                    </form>
                    </Card>
                </TabsContent>
                <TabsContent value="signup">
                    <Card>
                    <CardHeader>
                        <CardTitle>Create a New Store</CardTitle>
                        <CardDescription>Fill out the form to get started with StoreFlex Lite.</CardDescription>
                    </CardHeader>
                    <form action={handleSignup}>
                        <CardContent className="space-y-4">
                        {signupError && (
                             <Alert variant="destructive">
                                <AlertTitle>Signup Failed</AlertTitle>
                                <AlertDescription>{signupError}</AlertDescription>
                            </Alert>
                        )}
                         <div className="space-y-2">
                            <Label htmlFor="businessName">Business Name</Label>
                            <Input id="businessName" name="businessName" placeholder="My Awesome Store" required />
                        </div>
                        <div className="space-y-2">
                            <Label htmlFor="email-signup">Email</Label>
                            <Input id="email-signup" name="email" type="email" placeholder="m@example.com" required />
                        </div>
                        <div className="space-y-2">
                            <Label htmlFor="password-signup">Password</Label>
                            <Input id="password-signup" name="password" type="password" required />
                        </div>
                        </CardContent>
                        <CardFooter>
                            <SubmitButton>Create Store</SubmitButton>
                        </CardFooter>
                    </form>
                    </Card>
                </TabsContent>
            </Tabs>
             <p className="px-8 text-center text-sm text-muted-foreground mt-4">
                By continuing, you agree to our{' '}
                <a href="#" className="underline underline-offset-4 hover:text-primary">
                    Terms of Service
                </a>{' '}
                and{' '}
                <a href="#" className="underline underline-offset-4 hover:text-primary">
                    Privacy Policy
                </a>
                .
            </p>
        </div>
    </div>
  );
}
