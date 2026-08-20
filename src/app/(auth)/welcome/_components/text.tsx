"use client";

import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { useRouter } from "next/navigation";
import { useCallback, useEffect } from "react";

const WelcomeText: React.FC = () => {
  const router = useRouter();

  const changeRoute = useCallback(() => {
    const timer = setTimeout(() => {
      router.push("/dashboard");
    }, 5000);

    return () => clearTimeout(timer);
  }, [router]);

  useEffect(() => {
    changeRoute();
  }, [changeRoute]);

  return (
    <div className="flex h-screen items-center justify-center">
      <Card className="flex max-w-md">
        <CardHeader>
          <CardTitle className="text-3xl">Bem-vindo ao iChapter 🎉</CardTitle>
          <CardDescription className="text-base">
            Conta criada com sucesso!
          </CardDescription>
        </CardHeader>
        <CardContent>
          <p className="text-muted-foreground">
            Sua conta está pronta. Agora você pode começar sua jornada na
            plataforma.
          </p>
        </CardContent>
      </Card>
    </div>
  );
};

export default WelcomeText;
