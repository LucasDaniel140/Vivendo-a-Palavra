
"use client";

import React from 'react';

import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { useToast } from "@/hooks/use-toast";
import { ShoppingBasket, Users } from "lucide-react";


export default function AcoesSociaisPage() {
  const { toast } = useToast();
  
  function handleContactClick() {
    window.open("https://wa.me/5577999982750", "_blank");
  }

  function handleDonateClick() {
    window.open("https://wa.me/5577999982750", "_blank");
  }


  return (
    <div className="container mx-auto px-4 py-12 md:px-6">
      <div className="text-center mb-12">
        <h1 className="text-4xl md:text-5xl font-bold font-headline">Ações Sociais</h1>
        <p className="text-lg md:text-xl text-muted-foreground mt-4 max-w-3xl mx-auto">
          Nosso compromisso é servir a comunidade com amor e cuidado. Veja como atuamos e faça parte.
        </p>
      </div>

      <div className="flex flex-wrap justify-center gap-8 max-w-4xl mx-auto">
        <Card className="w-full max-w-sm">
          <CardHeader>
            <div className="flex justify-center mb-4">
              <Users className="w-14 h-14 text-primary" />
            </div>
            <CardTitle className="font-headline text-2xl text-center">Pré-cadastro de Beneficiários</CardTitle>
            <CardDescription className="text-center">
              Se você precisa de ajuda, entre em contato conosco. Nossa equipe fará o pré-cadastro com você.
            </CardDescription>
          </CardHeader>
          <CardContent>
            <Button onClick={handleContactClick} className="w-full" size="lg">
              Entrar em Contato para Pré-cadastro
            </Button>
          </CardContent>
        </Card>

        <Card className="bg-secondary w-full max-w-sm">
          <CardHeader>
            <div className="flex justify-center mb-4">
                <ShoppingBasket className="w-14 h-14 text-primary"/>
            </div>
            <CardTitle className="font-headline text-2xl text-center">Doe uma Cesta Básica</CardTitle>
            <CardDescription className="text-center">
              Com R$ 100,00 você alimenta uma família. Sua doação é um gesto de amor que transforma vidas.
            </CardDescription>
          </CardHeader>
          <CardContent>
            <Button onClick={handleDonateClick} className="w-full" size="lg">
              Doar
            </Button>
          </CardContent>
        </Card>

      </div>
    </div>
  );
}
