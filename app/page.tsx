"use client"

import { useState } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Separator } from "@/components/ui/separator"
import { Badge } from "@/components/ui/badge"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Eye, EyeOff, Mail, Lock, User, GraduationCap, BookOpen, Users, Code2, ArrowRight, CheckCircle, Star, Trophy } from 'lucide-react'
import Link from "next/link"
import { toast } from "@/hooks/use-toast"
import { Toaster } from "@/components/ui/toaster"
import { useRouter } from "next/navigation"

export default function LoginPage() {
  const [showPassword, setShowPassword] = useState(false)
  const [userType, setUserType] = useState<"student" | "instructor">("student")
  const [loginData, setLoginData] = useState({
    email: "",
    password: ""
  })
  const [isLoading, setIsLoading] = useState(false)
  
  const router = useRouter()

  const handleLogin = async () => {
    if (!loginData.email || !loginData.password) {
      toast({
        title: "Campos obrigatórios",
        description: "Por favor, preencha todos os campos",
        variant: "destructive"
      })
      return
    }

    setIsLoading(true)
    
    toast({
      title: "Fazendo login...",
      description: "Verificando suas credenciais"
    })

    // Simular login
    setTimeout(() => {
      setIsLoading(false)
      
      // Salvar tipo de usuário no localStorage
      localStorage.setItem("userType", userType)
      localStorage.setItem("userEmail", loginData.email)
      
      toast({
        title: "Login realizado com sucesso! 🎉",
        description: `Bem-vindo${userType === "student" ? "" : "a"} ${userType === "student" ? "aluno" : "instrutor"}!`,
        duration: 3000
      })

      // Redirecionar baseado no tipo de usuário
      setTimeout(() => {
        if (userType === "instructor") {
          router.push("/admin")
        } else {
          router.push("/dashboard")
        }
      }, 1500)
    }, 2000)
  }

  const handleDemoLogin = (type: "student" | "instructor") => {
    setUserType(type)
    setLoginData({
      email: type === "student" ? "aluno@demo.com" : "instrutor@demo.com",
      password: "demo123"
    })
    
    toast({
      title: "Dados demo preenchidos",
      description: `Clique em "Entrar" para acessar como ${type === "student" ? "aluno" : "instrutor"}`
    })
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-indigo-50 to-purple-50 flex items-center justify-center p-4">
      <div className="w-full max-w-6xl grid grid-cols-1 lg:grid-cols-2 gap-8 items-center">
        
        {/* Lado Esquerdo - Informações */}
        <div className="space-y-8">
          <div className="text-center lg:text-left">
            <div className="flex items-center justify-center lg:justify-start gap-3 mb-6">
              <div className="p-3 bg-blue-600 rounded-xl">
                <Code2 className="h-8 w-8 text-white" />
              </div>
              <h1 className="text-4xl font-bold bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
                Carreira360
              </h1>
            </div>
            <h2 className="text-3xl font-bold text-gray-900 mb-4">
              Acelere sua carreira em tecnologia
            </h2>
            <p className="text-xl text-gray-600 mb-8">
              Plataforma completa para preparação de entrevistas, desenvolvimento de currículo e mentoria profissional
            </p>
          </div>

          {/* Features */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="flex items-center gap-3 p-4 bg-white/60 rounded-lg backdrop-blur-sm">
              <CheckCircle className="h-6 w-6 text-green-600" />
              <span className="font-medium">Entrevistas Simuladas</span>
            </div>
            <div className="flex items-center gap-3 p-4 bg-white/60 rounded-lg backdrop-blur-sm">
              <Star className="h-6 w-6 text-yellow-600" />
              <span className="font-medium">Mentoria Especializada</span>
            </div>
            <div className="flex items-center gap-3 p-4 bg-white/60 rounded-lg backdrop-blur-sm">
              <Trophy className="h-6 w-6 text-purple-600" />
              <span className="font-medium">Roadmap Personalizado</span>
            </div>
            <div className="flex items-center gap-3 p-4 bg-white/60 rounded-lg backdrop-blur-sm">
              <BookOpen className="h-6 w-6 text-blue-600" />
              <span className="font-medium">Currículo Otimizado</span>
            </div>
          </div>

          {/* Estatísticas */}
          <div className="grid grid-cols-3 gap-4 text-center">
            <div className="p-4 bg-white/60 rounded-lg backdrop-blur-sm">
              <div className="text-2xl font-bold text-blue-600">10k+</div>
              <div className="text-sm text-gray-600">Alunos</div>
            </div>
            <div className="p-4 bg-white/60 rounded-lg backdrop-blur-sm">
              <div className="text-2xl font-bold text-green-600">95%</div>
              <div className="text-sm text-gray-600">Taxa de Sucesso</div>
            </div>
            <div className="p-4 bg-white/60 rounded-lg backdrop-blur-sm">
              <div className="text-2xl font-bold text-purple-600">500+</div>
              <div className="text-sm text-gray-600">Mentores</div>
            </div>
          </div>
        </div>

        {/* Lado Direito - Formulário de Login */}
        <div className="w-full max-w-md mx-auto">
          <Card className="shadow-2xl border-0 bg-white/80 backdrop-blur-sm">
            <CardHeader className="text-center pb-4">
              <CardTitle className="text-2xl font-bold">Fazer Login</CardTitle>
              <CardDescription>
                Entre na sua conta para continuar sua jornada
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-6">
              
              {/* Seleção de Tipo de Usuário */}
              <div className="space-y-3">
                <Label className="text-sm font-medium">Tipo de Conta</Label>
                <Tabs value={userType} onValueChange={(value) => setUserType(value as "student" | "instructor")} className="w-full">
                  <TabsList className="grid w-full grid-cols-2">
                    <TabsTrigger value="student" className="flex items-center gap-2">
                      <GraduationCap className="h-4 w-4" />
                      Aluno
                    </TabsTrigger>
                    <TabsTrigger value="instructor" className="flex items-center gap-2">
                      <Users className="h-4 w-4" />
                      Instrutor
                    </TabsTrigger>
                  </TabsList>
                </Tabs>
              </div>

              {/* Formulário */}
              <div className="space-y-4">
                <div className="space-y-2">
                  <Label htmlFor="email">E-mail</Label>
                  <div className="relative">
                    <Mail className="absolute left-3 top-3 h-4 w-4 text-gray-400" />
                    <Input
                      id="email"
                      type="email"
                      placeholder="seu@email.com"
                      className="pl-10"
                      value={loginData.email}
                      onChange={(e) => setLoginData(prev => ({ ...prev, email: e.target.value }))}
                    />
                  </div>
                </div>

                <div className="space-y-2">
                  <Label htmlFor="password">Senha</Label>
                  <div className="relative">
                    <Lock className="absolute left-3 top-3 h-4 w-4 text-gray-400" />
                    <Input
                      id="password"
                      type={showPassword ? "text" : "password"}
                      placeholder="Sua senha"
                      className="pl-10 pr-10"
                      value={loginData.password}
                      onChange={(e) => setLoginData(prev => ({ ...prev, password: e.target.value }))}
                    />
                    <Button
                      type="button"
                      variant="ghost"
                      size="sm"
                      className="absolute right-0 top-0 h-full px-3 py-2 hover:bg-transparent"
                      onClick={() => setShowPassword(!showPassword)}
                    >
                      {showPassword ? (
                        <EyeOff className="h-4 w-4 text-gray-400" />
                      ) : (
                        <Eye className="h-4 w-4 text-gray-400" />
                      )}
                    </Button>
                  </div>
                </div>

                <div className="flex items-center justify-between">
                  <div className="flex items-center space-x-2">
                    <input type="checkbox" id="remember" className="rounded" />
                    <Label htmlFor="remember" className="text-sm">Lembrar de mim</Label>
                  </div>
                  <Link href="#" className="text-sm text-blue-600 hover:underline">
                    Esqueceu a senha?
                  </Link>
                </div>

                <Button 
                  onClick={handleLogin} 
                  className="w-full bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700"
                  disabled={isLoading}
                >
                  {isLoading ? (
                    <div className="flex items-center gap-2">
                      <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin" />
                      Entrando...
                    </div>
                  ) : (
                    <div className="flex items-center gap-2">
                      Entrar
                      <ArrowRight className="h-4 w-4" />
                    </div>
                  )}
                </Button>
              </div>

              <Separator />

              {/* Login Demo */}
              <div className="space-y-3">
                <p className="text-sm text-center text-gray-600">Ou teste com contas demo:</p>
                <div className="grid grid-cols-2 gap-2">
                  <Button 
                    variant="outline" 
                    size="sm" 
                    onClick={() => handleDemoLogin("student")}
                    className="flex items-center gap-2"
                  >
                    <GraduationCap className="h-4 w-4" />
                    Demo Aluno
                  </Button>
                  <Button 
                    variant="outline" 
                    size="sm" 
                    onClick={() => handleDemoLogin("instructor")}
                    className="flex items-center gap-2"
                  >
                    <Users className="h-4 w-4" />
                    Demo Instrutor
                  </Button>
                </div>
              </div>

              <div className="text-center">
                <p className="text-sm text-gray-600">
                  Não tem uma conta?{" "}
                  <Link href="/auth/cadastro" className="text-blue-600 hover:underline font-medium">
                    Cadastre-se aqui
                  </Link>
                </p>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
      <Toaster />
    </div>
  )
}
