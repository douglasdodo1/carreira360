"use client"

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { Badge } from "@/components/ui/badge"
import { Progress } from "@/components/ui/progress"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { FileText, Download, Upload, Wand2, Eye, Edit, Save, Plus, Trash2, CheckCircle, AlertCircle } from 'lucide-react'
import { useState } from "react"
import { toast } from "@/hooks/use-toast"
import { Toaster } from "@/components/ui/toaster"

export default function CurriculoPage() {
  const [currentStep, setCurrentStep] = useState(1)
  const [isGenerating, setIsGenerating] = useState(false)
  const [curriculumData, setCurriculumData] = useState({
    personalInfo: {
      name: "",
      email: "",
      phone: "",
      location: "",
      linkedin: "",
      github: "",
      portfolio: ""
    },
    summary: "",
    experience: [],
    education: [],
    skills: [],
    projects: [],
    languages: [],
    certifications: []
  })

  const [templates, setTemplates] = useState([
    {
      id: 1,
      name: "Moderno Tech",
      description: "Design limpo e moderno para desenvolvedores",
      preview: "/placeholder.svg?height=300&width=200&text=Template+1",
      category: "tech"
    },
    {
      id: 2,
      name: "Executivo",
      description: "Formato tradicional para cargos seniores",
      preview: "/placeholder.svg?height=300&width=200&text=Template+2",
      category: "executive"
    },
    {
      id: 3,
      name: "Criativo",
      description: "Visual diferenciado para áreas criativas",
      preview: "/placeholder.svg?height=300&width=200&text=Template+3",
      category: "creative"
    }
  ])

  const [selectedTemplate, setSelectedTemplate] = useState(1)

  const handleGenerateWithAI = () => {
    setIsGenerating(true)
    
    toast({
      title: "Gerando currículo com IA",
      description: "Analisando suas informações e criando o currículo perfeito...",
      duration: 3000
    })

    setTimeout(() => {
      setIsGenerating(false)
      setCurriculumData(prev => ({
        ...prev,
        summary: "Desenvolvedor Full Stack com 3+ anos de experiência em React, Node.js e TypeScript. Especialista em criar soluções escaláveis e interfaces de usuário intuitivas. Apaixonado por tecnologia e sempre em busca de novos desafios.",
        skills: ["React", "TypeScript", "Node.js", "Python", "AWS", "Docker", "MongoDB", "PostgreSQL"]
      }))
      
      toast({
        title: "Currículo gerado com sucesso! 🎉",
        description: "Sua IA analisou suas informações e criou um currículo otimizado",
        duration: 4000
      })
    }, 3000)
  }

  const handleDownload = (format: string) => {
    toast({
      title: `Baixando currículo em ${format.toUpperCase()}`,
      description: "Seu currículo será baixado em instantes...",
      duration: 3000
    })
  }

  const addExperience = () => {
    setCurriculumData(prev => ({
      ...prev,
      experience: [...prev.experience, {
        id: Date.now(),
        company: "",
        position: "",
        startDate: "",
        endDate: "",
        current: false,
        description: ""
      }]
    }))
  }

  const addProject = () => {
    setCurriculumData(prev => ({
      ...prev,
      projects: [...prev.projects, {
        id: Date.now(),
        name: "",
        description: "",
        technologies: [],
        link: "",
        github: ""
      }]
    }))
  }

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold">Currículo Automatizado</h1>
          <p className="text-muted-foreground">
            Crie um currículo profissional otimizado com IA
          </p>
        </div>
        <div className="flex gap-2">
          <Button variant="outline" onClick={() => handleDownload('pdf')}>
            <Download className="h-4 w-4 mr-2" />
            PDF
          </Button>
          <Button variant="outline" onClick={() => handleDownload('docx')}>
            <Download className="h-4 w-4 mr-2" />
            Word
          </Button>
        </div>
      </div>

      {/* Progress Steps */}
      <div className="flex items-center justify-center space-x-4 mb-8">
        {[
          { step: 1, title: "Informações" },
          { step: 2, title: "Experiência" },
          { step: 3, title: "Projetos" },
          { step: 4, title: "Template" },
          { step: 5, title: "Finalizar" }
        ].map(({ step, title }) => (
          <div key={step} className="flex items-center">
            <div className={`w-8 h-8 rounded-full flex items-center justify-center text-sm font-medium ${
              currentStep >= step 
                ? 'bg-blue-600 text-white' 
                : 'bg-gray-200 text-gray-600'
            }`}>
              {currentStep > step ? <CheckCircle className="h-4 w-4" /> : step}
            </div>
            <span className="ml-2 text-sm font-medium">{title}</span>
            {step < 5 && (
              <div className={`w-12 h-1 mx-4 ${
                currentStep > step ? 'bg-blue-600' : 'bg-gray-200'
              }`} />
            )}
          </div>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Formulário */}
        <div className="lg:col-span-2">
          <Tabs value={`step-${currentStep}`} className="w-full">
            <TabsContent value="step-1" className="space-y-6">
              <Card>
                <CardHeader>
                  <CardTitle>Informações Pessoais</CardTitle>
                  <CardDescription>
                    Preencha suas informações básicas
                  </CardDescription>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div className="space-y-2">
                      <Label htmlFor="name">Nome Completo</Label>
                      <Input
                        id="name"
                        placeholder="Seu nome completo"
                        value={curriculumData.personalInfo.name}
                        onChange={(e) => setCurriculumData(prev => ({
                          ...prev,
                          personalInfo: { ...prev.personalInfo, name: e.target.value }
                        }))}
                      />
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="email">E-mail</Label>
                      <Input
                        id="email"
                        type="email"
                        placeholder="seu@email.com"
                        value={curriculumData.personalInfo.email}
                        onChange={(e) => setCurriculumData(prev => ({
                          ...prev,
                          personalInfo: { ...prev.personalInfo, email: e.target.value }
                        }))}
                      />
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="phone">Telefone</Label>
                      <Input
                        id="phone"
                        placeholder="(11) 99999-9999"
                        value={curriculumData.personalInfo.phone}
                        onChange={(e) => setCurriculumData(prev => ({
                          ...prev,
                          personalInfo: { ...prev.personalInfo, phone: e.target.value }
                        }))}
                      />
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="location">Localização</Label>
                      <Input
                        id="location"
                        placeholder="São Paulo, SP"
                        value={curriculumData.personalInfo.location}
                        onChange={(e) => setCurriculumData(prev => ({
                          ...prev,
                          personalInfo: { ...prev.personalInfo, location: e.target.value }
                        }))}
                      />
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="linkedin">LinkedIn</Label>
                      <Input
                        id="linkedin"
                        placeholder="linkedin.com/in/seuperfil"
                        value={curriculumData.personalInfo.linkedin}
                        onChange={(e) => setCurriculumData(prev => ({
                          ...prev,
                          personalInfo: { ...prev.personalInfo, linkedin: e.target.value }
                        }))}
                      />
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="github">GitHub</Label>
                      <Input
                        id="github"
                        placeholder="github.com/seuusuario"
                        value={curriculumData.personalInfo.github}
                        onChange={(e) => setCurriculumData(prev => ({
                          ...prev,
                          personalInfo: { ...prev.personalInfo, github: e.target.value }
                        }))}
                      />
                    </div>
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="summary">Resumo Profissional</Label>
                    <Textarea
                      id="summary"
                      placeholder="Descreva brevemente sua experiência e objetivos..."
                      value={curriculumData.summary}
                      onChange={(e) => setCurriculumData(prev => ({ ...prev, summary: e.target.value }))}
                    />
                  </div>
                </CardContent>
              </Card>
            </TabsContent>

            <TabsContent value="step-2" className="space-y-6">
              <Card>
                <CardHeader>
                  <div className="flex items-center justify-between">
                    <div>
                      <CardTitle>Experiência Profissional</CardTitle>
                      <CardDescription>
                        Adicione suas experiências de trabalho
                      </CardDescription>
                    </div>
                    <Button onClick={addExperience}>
                      <Plus className="h-4 w-4 mr-2" />
                      Adicionar
                    </Button>
                  </div>
                </CardHeader>
                <CardContent className="space-y-4">
                  {curriculumData.experience.length === 0 ? (
                    <div className="text-center py-8 text-muted-foreground">
                      <FileText className="h-12 w-12 mx-auto mb-4 opacity-50" />
                      <p>Nenhuma experiência adicionada ainda</p>
                      <p className="text-sm">Clique em "Adicionar" para começar</p>
                    </div>
                  ) : (
                    curriculumData.experience.map((exp: any, index) => (
                      <div key={exp.id} className="p-4 border rounded-lg space-y-4">
                        <div className="flex items-center justify-between">
                          <h4 className="font-medium">Experiência {index + 1}</h4>
                          <Button variant="ghost" size="sm">
                            <Trash2 className="h-4 w-4" />
                          </Button>
                        </div>
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                          <Input placeholder="Empresa" />
                          <Input placeholder="Cargo" />
                          <Input type="date" placeholder="Data de início" />
                          <Input type="date" placeholder="Data de fim" />
                        </div>
                        <Textarea placeholder="Descreva suas responsabilidades e conquistas..." />
                      </div>
                    ))
                  )}
                </CardContent>
              </Card>
            </TabsContent>

            <TabsContent value="step-3" className="space-y-6">
              <Card>
                <CardHeader>
                  <div className="flex items-center justify-between">
                    <div>
                      <CardTitle>Projetos</CardTitle>
                      <CardDescription>
                        Destaque seus principais projetos
                      </CardDescription>
                    </div>
                    <Button onClick={addProject}>
                      <Plus className="h-4 w-4 mr-2" />
                      Adicionar
                    </Button>
                  </div>
                </CardHeader>
                <CardContent className="space-y-4">
                  {curriculumData.projects.length === 0 ? (
                    <div className="text-center py-8 text-muted-foreground">
                      <FileText className="h-12 w-12 mx-auto mb-4 opacity-50" />
                      <p>Nenhum projeto adicionado ainda</p>
                      <p className="text-sm">Clique em "Adicionar" para começar</p>
                    </div>
                  ) : (
                    curriculumData.projects.map((project: any, index) => (
                      <div key={project.id} className="p-4 border rounded-lg space-y-4">
                        <div className="flex items-center justify-between">
                          <h4 className="font-medium">Projeto {index + 1}</h4>
                          <Button variant="ghost" size="sm">
                            <Trash2 className="h-4 w-4" />
                          </Button>
                        </div>
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                          <Input placeholder="Nome do projeto" />
                          <Input placeholder="Link do projeto" />
                        </div>
                        <Textarea placeholder="Descreva o projeto e tecnologias utilizadas..." />
                      </div>
                    ))
                  )}
                </CardContent>
              </Card>
            </TabsContent>

            <TabsContent value="step-4" className="space-y-6">
              <Card>
                <CardHeader>
                  <CardTitle>Escolha o Template</CardTitle>
                  <CardDescription>
                    Selecione o design que melhor representa seu perfil
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                    {templates.map((template) => (
                      <div
                        key={template.id}
                        className={`p-4 border rounded-lg cursor-pointer transition-all ${
                          selectedTemplate === template.id
                            ? 'border-blue-500 bg-blue-50'
                            : 'hover:border-gray-300'
                        }`}
                        onClick={() => setSelectedTemplate(template.id)}
                      >
                        <div className="aspect-[3/4] bg-gray-100 rounded mb-3 flex items-center justify-center">
                          <FileText className="h-12 w-12 text-gray-400" />
                        </div>
                        <h4 className="font-medium">{template.name}</h4>
                        <p className="text-sm text-muted-foreground">{template.description}</p>
                        <Badge variant="outline" className="mt-2">
                          {template.category}
                        </Badge>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>
            </TabsContent>

            <TabsContent value="step-5" className="space-y-6">
              <Card>
                <CardHeader>
                  <CardTitle>Finalizar Currículo</CardTitle>
                  <CardDescription>
                    Revise e finalize seu currículo profissional
                  </CardDescription>
                </CardHeader>
                <CardContent className="space-y-6">
                  <div className="text-center">
                    <Button
                      onClick={handleGenerateWithAI}
                      disabled={isGenerating}
                      className="bg-gradient-to-r from-purple-600 to-blue-600 hover:from-purple-700 hover:to-blue-700"
                    >
                      {isGenerating ? (
                        <div className="flex items-center gap-2">
                          <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin" />
                          Gerando com IA...
                        </div>
                      ) : (
                        <div className="flex items-center gap-2">
                          <Wand2 className="h-4 w-4" />
                          Otimizar com IA
                        </div>
                      )}
                    </Button>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <Button onClick={() => handleDownload('pdf')} className="w-full">
                      <Download className="h-4 w-4 mr-2" />
                      Baixar PDF
                    </Button>
                    <Button variant="outline" onClick={() => handleDownload('docx')} className="w-full">
                      <Download className="h-4 w-4 mr-2" />
                      Baixar Word
                    </Button>
                  </div>
                </CardContent>
              </Card>
            </TabsContent>
          </Tabs>

          {/* Navigation */}
          <div className="flex justify-between mt-6">
            <Button
              variant="outline"
              onClick={() => setCurrentStep(Math.max(1, currentStep - 1))}
              disabled={currentStep === 1}
            >
              Anterior
            </Button>
            <Button
              onClick={() => setCurrentStep(Math.min(5, currentStep + 1))}
              disabled={currentStep === 5}
            >
              Próximo
            </Button>
          </div>
        </div>

        {/* Preview */}
        <div className="lg:col-span-1">
          <Card className="sticky top-6">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Eye className="h-5 w-5" />
                Preview
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="aspect-[3/4] bg-gray-50 rounded-lg border-2 border-dashed border-gray-200 flex items-center justify-center">
                <div className="text-center">
                  <FileText className="h-12 w-12 mx-auto mb-4 text-gray-400" />
                  <p className="text-sm text-muted-foreground">
                    Preview do currículo aparecerá aqui
                  </p>
                </div>
              </div>
              
              <div className="mt-4 space-y-2">
                <div className="flex justify-between text-sm">
                  <span>Completude:</span>
                  <span className="font-medium">65%</span>
                </div>
                <Progress value={65} />
                <div className="flex items-center gap-2 text-sm">
                  <CheckCircle className="h-4 w-4 text-green-600" />
                  <span>Informações básicas</span>
                </div>
                <div className="flex items-center gap-2 text-sm">
                  <AlertCircle className="h-4 w-4 text-yellow-600" />
                  <span>Adicione mais experiências</span>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>

      <Toaster />
    </div>
  )
}
