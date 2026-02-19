"use client";

import { Crown, Shield, Users } from "lucide-react";
import SignInForm from "./_components/signInForm";

export default function SignInPage() {
  const features = [
    {
      name: "Shield",
      text: "Acesso seguro e protegido",
      icon: <Shield className="h-4 w-4 text-primary" />,
    },
    {
      name: "Users",
      text: "Gestão completa de membros",
      icon: <Users className="h-4 w-4 text-primary" />,
    },
  ];

  return (
    <div className="min-h-screen bg-background">
      <div className="flex min-h-[calc(100vh-120px)]">
        <div className="hidden lg:flex lg:w-1/2 bg-muted/30 items-center justify-center">
          <div className="text-center max-w-md px-8">
            <div className="bg-primary/10 w-24 h-24 rounded-3xl flex items-center justify-center mx-auto mb-8">
              <Crown className="h-12 w-12 text-primary" />
            </div>
            <h2 className="text-3xl font-bold mb-6 tracking-tight">iChapter</h2>
            <p className="text-muted-foreground text-lg leading-relaxed mb-8">
              Acesse sua conta para continuar gerenciando seu capítulo DeMolay
              com facilidade e segurança
            </p>

            {features.map((feature, index) => (
              <div
                key={index}
                className="flex items-center space-x-3 not-last:mb-4"
              >
                <div className="bg-primary/10 w-8 h-8 rounded-lg flex items-center justify-center">
                  {feature.icon}
                </div>
                <span className="text-sm text-muted-foreground">
                  {feature.text}
                </span>
              </div>
            ))}
          </div>
        </div>

        <div className="w-full lg:w-1/2 flex items-center justify-center p-6 md:p-8">
          <div className="w-full max-w-md">
            <div className="text-center mb-8 hidden">
              <h1 className="text-2xl font-bold mb-2 tracking-tight">Entrar</h1>
              <p className="text-muted-foreground">Acesse sua conta iChapter</p>
            </div>

            <SignInForm />
          </div>
        </div>
      </div>
    </div>
  );
}
