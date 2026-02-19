import { Button } from "@/components/ui/button";
import { ArrowRight, CheckCircle } from "lucide-react";
import { Highlighter } from "@/components/ui/highlighter";
import { Route } from "next";
import Link from "next/link";

const Hero: React.FC = () => {
  const features = [
    {
      text: "Configuração rápida",
      icon: <CheckCircle className="h-5 w-5 text-green-500 mr-3 shrink-0" />,
    },
    {
      text: "Suporte completo",
      icon: <CheckCircle className="h-5 w-5 text-green-500 mr-3 shrink-0" />,
    },
    {
      text: "100% seguro",
      icon: <CheckCircle className="h-5 w-5 text-green-500 mr-3 shrink-0" />,
    },
  ];

  return (
    <section className="py-24 md:py-32 lg:py-40 min-h-screen flex items-center">
      <div className="container mx-auto px-6">
        <div className="text-center max-w-5xl mx-auto">
          <h1 className="text-4xl md:text-6xl lg:text-7xl font-bold tracking-tight mb-8 md:mb-12 leading-tight">
            Gerencie seu capítulo
            <span className="text-white px-0.5">
              <Highlighter color="#ff0000">DeMolay</Highlighter>
            </span>
            com facilidade
          </h1>

          <p className="text-lg md:text-xl lg:text-2xl text-muted-foreground mb-12 md:mb-16 max-w-4xl mx-auto leading-relaxed">
            Sistema completo para administração de capítulos DeMolays.
            Simplifique processos, fortaleça a união e foque no que realmente
            importa.
          </p>

          <div className="flex flex-col sm:flex-row gap-4 md:gap-6 justify-center mb-16 md:mb-20">
            <Button
              asChild
              size="lg"
              className="text-lg px-10 py-4 font-semibold"
            >
              <Link href={"/sign-up" as Route} className="flex items-center">
                Começar agora
                <ArrowRight className="ml-3 h-5 w-5" />
              </Link>
            </Button>

            <Button
              asChild
              variant="outline"
              size="lg"
              className="text-lg px-10 py-4 font-semibold"
            >
              <Link href={"/sign-in" as Route}>Ver demonstração</Link>
            </Button>
          </div>

          <div className="flex flex-col sm:flex-row items-center justify-center space-y-4 sm:space-y-0 sm:space-x-12 text-base text-muted-foreground">
            {features.map((feature, index) => (
              <div key={index} className="flex items-center">
                {feature.icon}
                <span className="font-medium">{feature.text}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
