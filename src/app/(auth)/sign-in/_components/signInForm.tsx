"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";

import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";
import { z } from "zod";

import { Button } from "@/components/ui/button";
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import { PasswordInput } from "@/components/ui/input-password";
import { toast } from "sonner";
import { Loader2Icon } from "lucide-react";
// import { signIn } from "@/server/auth/sign-in/actions";
import { getCookie } from "@/lib/cookies";

import type { Route } from "next";
import { COOKIE_NAMES } from "@/shared/constants/cookie-names";

const formSchema = z.object({
  email: z.email({
    message: "Please, insert a valid email.",
  }),
  password: z.string().min(6, {
    message: "Password must be at least 6 characters long.",
  }),
});

const SignInHeader: React.FC = () => {
  return (
    <div className="flex flex-col items-center space-y-2">
      <Link href={"/" as Route} className="flex text-4xl font-extrabold">
        iChapter
      </Link>
      <h1 className="text-2xl leading-tight tracking-tight md:text-3xl">
        Acesse sua conta
      </h1>
    </div>
  );
};

const SignInFooter: React.FC = () => (
  <p>
    <span>Não tem uma conta?</span>
    <Link href={"/sign-up" as Route} className="ml-2 font-bold">
      Cadastrar capítulo
    </Link>
  </p>
);

const SignInForgot: React.FC = () => (
  <div className="flex items-center justify-end">
    <Link
      href={"/forgot-password" as Route}
      className="text-sm text-primary/50"
    >
      Esqueceu sua senha?
    </Link>
  </div>
);

const LoginForm = () => {
  const router = useRouter();

  const form = useForm<z.infer<typeof formSchema>>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      email: "",
      password: "",
    },
  });

  const onSubmit = async (values: z.infer<typeof formSchema>) => {
    try {
      const isUserAgreedCookies = getCookie(COOKIE_NAMES.NAME);
      if (!isUserAgreedCookies) {
        throw new Error("You must accept cookies to sign in.");
      }

      await new Promise((resolve) => setTimeout(resolve, 2000)); // Simulate network delay
      console.log("Form values:", values);
      // throw new Error("Simulated sign-in error"); // Simulate an error response
      //   await signIn(values.email, values.password);

      toast.success("Successfully signed in!");
      router.push("/dashboard" as Route);
    } catch (error) {
      toast.error(
        (error as Error).message || "Something went wrong. Please try again.",
      );
    }
  };

  return (
    <Form {...form}>
      <form onSubmit={form.handleSubmit(onSubmit)}>
        <FormField
          control={form.control}
          name="email"
          render={({ field }) => (
            <FormItem className="mb-5">
              <FormLabel>E-mail</FormLabel>
              <FormControl>
                <Input
                  placeholder="Digite seu e-mail"
                  autoComplete="email"
                  {...field}
                />
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />

        <FormField
          control={form.control}
          name="password"
          render={({ field }) => (
            <FormItem className="mt-5">
              <FormLabel>Senha</FormLabel>
              <FormControl>
                <PasswordInput
                  placeholder="Digite sua senha"
                  autoComplete="current-password"
                  {...field}
                />
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />
        <SignInForgot />

        <Button
          type="submit"
          size={"lg"}
          className="mt-5 w-full"
          disabled={form.formState.isSubmitting}
        >
          {form.formState.isSubmitting && (
            <>
              <Loader2Icon className="animate-spin" />
              <span>Entrando...</span>
            </>
          )}
          {!form.formState.isSubmitting && <span>Entrar</span>}
        </Button>
      </form>
    </Form>
  );
};

const SignInForm: React.FC = () => {
  return (
    <div className="flex justify-center items-center">
      <div className="p-6 space-y-4 md:space-y-6 sm:p-8">
        <SignInHeader />
        <div className="w-full rounded-2xl sm:w-75">
          <LoginForm />
        </div>
        <SignInFooter />
      </div>
    </div>
  );
};

export default SignInForm;
