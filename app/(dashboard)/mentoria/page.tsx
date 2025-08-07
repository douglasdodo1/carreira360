"use client"

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Progress } from "@/components/ui/progress"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Linkedin, Eye, Edit, Save, TrendingUp, Users, MessageSquare, Star, CheckCircle, AlertTriangle, Lightbulb, Target } from 'lucide-react'
import { useState } from "react"
import { toast } from "@/hooks/use-toast"
import { Toaster } from "@/components/ui/toaster"

export default function MentoriaPage() {
  const [profileScore, setProfileScore] = useState(87)
  const [isOptimizing, setIsOptimizing] = useState(false)
  const [profileData, setProfileData] = useState({
    headline: "Desenvolvedor Frontend | React | TypeScript | JavaScript",
    summary: "Desenvolvedor Frontend apaixonado por criar experiências digitais incríveis. Especialista em React, TypeScript e arquitetura de componentes. Sempre em busca de novos desafios e oportunidades de crescimento.",
    experience: "3+ anos de experiência",
    skills: ["React", "TypeScript", "JavaScript", "HTML/CSS", "Node.js", "Git"],
    connections: 847,
    weeklyViews: 156,
    searchAppearances: 23
  })

  const [suggestions, setSuggestions] = useState([
    {
      id: 1,
      type: "critical",
      title: "Adicione uma foto profissional",
      description: "Perfis com foto recebem 21x mais visualizações",
      impact: "Alto",
      completed: false
    },
    {
      id: 2,
      type: "important",
      title: "Otimize seu headline",
      description: "Use palavras-chave relevantes para sua área",
      impact: "Alto",
      completed: false
    },
    {
      id: 3,
      type: "suggestion",
      title: "Adicione mais projetos",
      description: "Mostre seu trabalho com links e descrições detalhadas",
      impact: "Médio",
      completed: true
    },
    {
      id: 4,
      type: "suggestion",
      title: "Publique conteúdo regularmente",
      description: "Compartilhe insights e conhecimento técnico",
      impact: "Médio",
      completed: false
    },
    {
      id: 5,
      type: "important",
      title: "Peça recomendações",
      description: "Solicite recomendações de colegas e supervisores",
      impact: "Alto",
      completed: false
    }
  ])

  const handleOptimizeProfile = () => {
    setIsOptimizing(true)
    
    toast({
      title: "Otimizando perfil com IA",
      description: "Analisando seu perfil e gerando sugestões personalizadas...",
      duration: 3000
    })

    setTimeout(() => {
      setIsOptimizing(false)
      setProfileScore(Math.min(profileScore + 8, 100))
      
      toast({
        title: "Perfil otimizado! 🚀",
        description: "Sua pontuação aumentou! Veja as novas sugestões.",
        duration: 4000
      })
    }, 3000)
  }

  const handleCompleteSuggestion = (suggestionId: number) => {
    setSuggestions(prev => prev.map(s => 
      s.id === suggestionId ? { ...s, completed: true } : s
    ))
    
    setProfileScore(prev => Math.min(prev + 3, 100))
    
    toast({
      title: "Sugestão implementada! ✅",
      description: "Sua pontuação do LinkedIn aumentou!",
      duration: 3000
    })
  }

  const getSuggestionIcon = (type: string) => {
    switch (type) {
      case "critical":
        return <AlertTriangle className="h-5 w-5 text-red-600" />
      case "important":
        return <Target className="h-5 w-5 text-yellow-600" />
      case "suggestion":
        return <Lightbulb className="h-5 w-5 text-blue-600" />
      default:
        return <CheckCircle className="h-5 w-5 text-green-600" />
    }
  }

  const getSuggestionColor = (type: string) => {
    switch (type) {
      case "critical":
        return "border-red-200 bg-red-50"
      case "important":
        return "border-yellow-200 bg-yellow-50"
      case "suggestion":
        return "border-blue-200 bg-blue-50"
      default:
        return "border-green-200 bg-green-50"
    }
  }

  const getImpactColor = (impact: string) => {
    switch (impact) {
      case "Alto":
        return "destructive"
      case "Médio":
        return "default"
      case "Baixo":
        return "secondary"
      default:
        return "outline"
    }
  }

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold">Mentoria LinkedIn</h1>
        <p className="text-muted-foreground">
          Otimize seu perfil para ser encontrado por recrutadores
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Main Content */}
        <div className="lg:col-span-2 space-y-6">
          {/* Profile Score */}
          <Card>
            <CardHeader>
              <div className="flex items-center justify-between">
                <div>
                  <CardTitle className="flex items-center gap-2">
                    <Linkedin className="h-5 w-5 text-blue-600" />
                    Pontuação do Perfil
                  </CardTitle>
                  <CardDescription>
                    Baseado nas melhores práticas do LinkedIn
                  </CardDescription>
                </div>
                <Button
                  onClick={handleOptimizeProfile}
                  disabled={isOptimizing}
                  className="bg-gradient-to-r from-blue-600 to-purple-600"
                >
                  {isOptimizing ? (
                    <div className="flex items-center gap-2">
                      <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin" />
                      Otimizando...
                    </div>
                  ) : (
                    "Otimizar com IA"
                  )}
                </Button>
              </div>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                <div className="flex items-center justify-between">
                  <span className="text-3xl font-bold text-blue-600">{profileScore}/100</span>
                  <Badge variant={profileScore >= 80 ? "default" : profileScore >= 60 ? "secondary" : "destructive"}>
                    {profileScore >= 80 ? "Excelente" : profileScore >= 60 ? "Bom" : "Precisa melhorar"}
                  </Badge>
                </div>
                <Progress value={profileScore} className="h-3" />
                <div className="grid grid-cols-3 gap-4 text-center">
                  <div>
                    <div className="text-2xl font-bold text-green-600">{profileData.weeklyViews}</div>
                    <p className="text-xs text-muted-foreground">Visualizações/semana</p>
                  </div>
                  <div>
                    <div className="text-2xl font-bold text-blue-600">{profileData.connections}</div>
                    <p className="text-xs text-muted-foreground">Conexões</p>
                  </div>
                  <div>
                    <div className="text-2xl font-bold text-purple-600">{profileData.searchAppearances}</div>
                    <p className="text-xs text-muted-foreground">Aparições em busca</p>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Profile Editor */}
          <Tabs defaultValue="basic" className="w-full">
            <TabsList className="grid w-full grid-cols-3">
              <TabsTrigger value="basic">Informações Básicas</TabsTrigger>
              <TabsTrigger value="experience">Experiência</TabsTrigger>
              <TabsTrigger value="content">Conteúdo</TabsTrigger>
            </TabsList>

            <TabsContent value="basic" className="space-y-4">
              <Card>
                <CardHeader>
                  <CardTitle>Headline e Resumo</CardTitle>
                  <CardDescription>
                    Primeira impressão que os recrutadores terão
                  </CardDescription>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="space-y-2">
                    <label className="text-sm font-medium">Headline</label>
                    <Input
                      value={profileData.headline}
                      onChange={(e) => setProfileData(prev => ({ ...prev, headline: e.target.value }))}
                      placeholder="Ex: Desenvolvedor Frontend | React | TypeScript"
                    />
                    <p className="text-xs text-muted-foreground">
                      {profileData.headline.length}/220 caracteres
                    </p>
                  </div>
                  <div className="space-y-2">
                    <label className="text-sm font-medium">Resumo</label>
                    <Textarea
                      value={profileData.summary}
                      onChange={(e) => setProfileData(prev => ({ ...prev, summary: e.target.value }))}
                      placeholder="Conte sua história profissional..."
                      className="min-h-32"
                    />
                    <p className="text-xs text-muted-foreground">
                      {profileData.summary.length}/2000 caracteres
                    </p>
                  </div>
                  <Button>
                    <Save className="h-4 w-4 mr-2" />
                    Salvar Alterações
                  </Button>
                </CardContent>
              </Card>
            </TabsContent>

            <TabsContent value="experience" className="space-y-4">
              <Card>
                <CardHeader>
                  <CardTitle>Experiência Profissional</CardTitle>
                  <CardDescription>
                    Destaque suas conquistas e responsabilidades
                  </CardDescription>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="p-4 border rounded-lg">
                    <div className="flex items-center justify-between mb-2">
                      <h4 className="font-medium">Desenvolvedor Frontend</h4>
                      <Button variant="ghost" size="sm">
                        <Edit className="h-4 w-4" />
                      </Button>
                    </div>
                    <p className="text-sm text-muted-foreground">TechCorp • 2022 - Presente</p>
                    <p className="text-sm mt-2">
                      Desenvolvimento de aplicações React com TypeScript, implementação de design systems e otimização de performance.
                    </p>
                    <div className="flex flex-wrap gap-1 mt-2">
                      {["React", "TypeScript", "Next.js", "Tailwind"].map(skill => (
                        <Badge key={skill} variant="secondary" className="text-xs">
                          {skill}
                        </Badge>
                      ))}
                    </div>
                  </div>
                  <Button variant="outline">
                    Adicionar Experiência
                  </Button>
                </CardContent>
              </Card>
            </TabsContent>

            <TabsContent value="content" className="space-y-4">
              <Card>
                <CardHeader>
                  <CardTitle>Estratégia de Conteúdo</CardTitle>
                  <CardDescription>
                    Publique conteúdo relevante para sua área
                  </CardDescription>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div className="p-4 border rounded-lg">
                      <h4 className="font-medium mb-2">Posts Técnicos</h4>
                      <p className="text-sm text-muted-foreground mb-3">
                        Compartilhe conhecimento e experiências
                      </p>
                      <Button size="sm" variant="outline">
                        Criar Post
                      </Button>
                    </div>
                    <div className="p-4 border rounded-lg">
                      <h4 className="font-medium mb-2">Projetos</h4>
                      <p className="text-sm text-muted-foreground mb-3">
                        Mostre seu trabalho e conquistas
                      </p>
                      <Button size="sm" variant="outline">
                        Adicionar Projeto
                      </Button>
                    </div>
                  </div>
                  <div className="space-y-2">
                    <h4 className="font-medium">Ideias de Conteúdo</h4>
                    <div className="space-y-2">
                      {[
                        "Como otimizar performance em React",
                        "Minha jornada aprendendo TypeScript",
                        "5 dicas para código mais limpo",
                        "Projeto: Sistema de Design do zero"
                      ].map((idea, index) => (
                        <div key={index} className="flex items-center gap-2 p-2 border rounded">
                          <Lightbulb className="h-4 w-4 text-yellow-600" />
                          <span className="text-sm">{idea}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                </CardContent>
              </Card>
            </TabsContent>
          </Tabs>
        </div>

        {/* Sidebar */}
        <div className="space-y-6">
          {/* Suggestions */}
          <Card>
            <CardHeader>
              <CardTitle>Sugestões de Melhoria</CardTitle>
              <CardDescription>
                {suggestions.filter(s => !s.completed).length} pendentes
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-3">
              {suggestions.filter(s => !s.completed).slice(0, 3).map((suggestion) => (
                <div
                  key={suggestion.id}
                  className={`p-3 border rounded-lg ${getSuggestionColor(suggestion.type)}`}
                >
                  <div className="flex items-start gap-2">
                    {getSuggestionIcon(suggestion.type)}
                    <div className="flex-1">
                      <h4 className="font-medium text-sm">{suggestion.title}</h4>
                      <p className="text-xs text-muted-foreground mt-1">
                        {suggestion.description}
                      </p>
                      <div className="flex items-center justify-between mt-2">
                        <Badge variant={getImpactColor(suggestion.impact)} className="text-xs">
                          {suggestion.impact}
                        </Badge>
                        <Button
                          size="sm"
                          variant="outline"
                          onClick={() => handleCompleteSuggestion(suggestion.id)}
                        >
                          Implementar
                        </Button>
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </CardContent>
          </Card>

          {/* Analytics */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <TrendingUp className="h-5 w-5" />
                Analytics
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="space-y-3">
                <div className="flex justify-between text-sm">
                  <span>Visualizações do perfil</span>
                  <span className="font-medium text-green-600">+23%</span>
                </div>
                <div className="flex justify-between text-sm">
                  <span>Aparições em busca</span>
                  <span className="font-medium text-blue-600">+15%</span>
                </div>
                <div className="flex justify-between text-sm">
                  <span>Novas conexões</span>
                  <span className="font-medium text-purple-600">+8</span>
                </div>
                <div className="flex justify-between text-sm">
                  <span>Mensagens recebidas</span>
                  <span className="font-medium">12</span>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Quick Actions */}
          <Card>
            <CardHeader>
              <CardTitle>Ações Rápidas</CardTitle>
            </CardHeader>
            <CardContent className="space-y-2">
              <Button variant="outline" className="w-full justify-start">
                <Users className="h-4 w-4 mr-2" />
                Conectar com Recrutadores
              </Button>
              <Button variant="outline" className="w-full justify-start">
                <MessageSquare className="h-4 w-4 mr-2" />
                Pedir Recomendações
              </Button>
              <Button variant="outline" className="w-full justify-start">
                <Star className="h-4 w-4 mr-2" />
                Endossar Habilidades
              </Button>
              <Button variant="outline" className="w-full justify-start">
                <Eye className="h-4 w-4 mr-2" />
                Visualizar Perfil Público
              </Button>
            </CardContent>
          </Card>

          {/* Progress */}
          <Card>
            <CardHeader>
              <CardTitle>Progresso Semanal</CardTitle>
            </CardHeader>
            <CardContent className="space-y-3">
              <div className="space-y-2">
                <div className="flex justify-between text-sm">
                  <span>Meta de visualizações</span>
                  <span>156/200</span>
                </div>
                <Progress value={78} />
              </div>
              <div className="space-y-2">
                <div className="flex justify-between text-sm">
                  <span>Novas conexões</span>
                  <span>8/10</span>
                </div>
                <Progress value={80} />
              </div>
              <div className="space-y-2">
                <div className="flex justify-between text-sm">
                  <span>Posts publicados</span>
                  <span>2/3</span>
                </div>
                <Progress value={67} />
              </div>
            </CardContent>
          </Card>
        </div>
      </div>

      <Toaster />
    </div>
  )
}
