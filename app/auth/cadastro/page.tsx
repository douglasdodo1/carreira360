"use client"

import { useState } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { Separator } from "@/components/ui/separator"
import { Badge } from "@/components/ui/badge"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Checkbox } from "@/components/ui/checkbox"
import { Eye, EyeOff, Mail, Lock, User, GraduationCap, Users, Code2, ArrowRight, CheckCircle, Star, Trophy, MapPin, Calendar, Briefcase, Award } from 'lucide-react'
import Link from "next/link"
import { toast } from "@/hooks/use-toast"
import { Toaster } from "@/components/ui/toaster"
import { useRouter } from "next/navigation"

export default function CadastroPage() {
  const [showPassword, setShowPassword] = useState(false)
  const [showConfirmPassword, setShowConfirmPassword] = useState(false)
  const [userType, setUserType] = useState<"student" | "instructor">("student")
  const [currentStep, setCurrentStep] = useState(1)
  const [isLoading, setIsLoading] = useState(false)
  
  const router = useRouter()

  const [studentData, setStudentData] = useState({
    name: "",
    email: "",
    password: "",
    confirmPassword: "",
    phone: "",
    city: "",
    experience: "",
    interests: [] as string[],
    goals: "",
    agreeTerms: false
  })

  const [instructorData, setInstructorData] = useState({
    name: "",
    email: "",
    password: "",
    confirmPassword: "",
    phone: "",
    city: "",
    company: "",
    position: "",
    experience: "",
    specialties: [] as string[],
    bio: "",
    linkedin: "",
    hourlyRate: "",
    agreeTerms: false
  })

  const interests = [
    "Frontend Development", "Backend Development", "Full Stack", "Mobile Development",
    "DevOps", "Data Science", "Machine Learning", "UI/UX Design", "Product Management", "QA Testing"
  ]

  const specialties = [
    "React", "Node.js", "Python", "Java", "JavaScript", "TypeScript", "AWS", "Docker",
    "System Design", "Algorithms", "Database Design", "Microservices", "Leadership", "Mentoring"
  ]

  const handleInterestToggle = (interest: string) => {
    setStudentData(prev => ({
      ...prev,
      interests: prev.interests.includes(interest)
        ? prev.interests.filter(i => i !== interest)
        : [...prev.interests, interest]
    }))
  }

  const handleSpecialtyToggle = (specialty: string) => {
    setInstructorData(prev => ({
      ...prev,
      specialties: prev.specialties.includes(specialty)
        ? prev.specialties.filter(s => s !== specialty)
        : [...prev.specialties, specialty]
    }))
  }

  const validateStep1 = () => {
    const data = userType === "student" ? studentData : instructorData
    
    if (!data.name || !data.email || !data.password || !data.confirmPassword) {
      toast({
        title: "Campos obrigatórios",
        description: "Por favor, preencha todos os campos básicos",
        variant: "destructive"
      })
      return false
    }

    if (data.password !== data.confirmPassword) {
      toast({
        title: "Senhas não coincidem",
        description: "As senhas digitadas não são iguais",
        variant: "destructive"
      })
      return false
    }

    if (data.password.length < 6) {
      toast({
        title: "Senha muito fraca",
        description: "A senha deve ter pelo menos 6 caracteres",
        variant: "destructive"
      })
      return false
    }

    return true
  }

  const validateStep2 = () => {
    if (userType === "student") {
      if (!studentData.experience || studentData.interests.length === 0) {
        toast({
          title: "Informações incompletas",
          description: "Por favor, preencha sua experiência e selecione pelo menos um interesse",
          variant: "destructive"
        })
        return false
      }
    } else {
      if (!instructorData.company || !instructorData.position || instructorData.specialties.length === 0) {
        toast({
          title: "Informações incompletas",
          description: "Por favor, preencha as informações profissionais e especialidades",
          variant: "destructive"
        })
        return false
      }
    }
    return true
  }

  const handleNextStep = () => {
    if (currentStep === 1 && validateStep1()) {
      setCurrentStep(2)
    } else if (currentStep === 2 && validateStep2()) {
      setCurrentStep(3)
    }
  }

  const handleRegister = async () => {
    const data = userType === "student" ? studentData : instructorData
    
    if (!data.agreeTerms) {
      toast({
        title: "Termos não aceitos",
        description: "Você deve aceitar os termos de uso para continuar",
        variant: "destructive"
      })
      return
    }

    setIsLoading(true)
    
    toast({
      title: "Criando sua conta...",
      description: "Processando suas informações"
    })

    // Simular cadastro
    setTimeout(() => {
      setIsLoading(false)
      
      toast({
        title: "Conta criada com sucesso! 🎉",
        description: `Bem-vindo${userType === "student" ? "" : "a"} à Carreira360!`,
        duration: 4000
      })

      // Salvar dados no localStorage
      localStorage.setItem("userType", userType)
      localStorage.setItem("userEmail", data.email)
      localStorage.setItem("userName", data.name)

      setTimeout(() => {
        router.push("/")
      }, 2000)
    }, 3000)
  }

  const renderStep1 = () => (
    <div className="space-y-4">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div className="space-y-2">
          <Label htmlFor="name">Nome Completo *</Label>
          <div className="relative">
            <User className="absolute left-3 top-3 h-4 w-4 text-gray-400" />
            <Input
              id="name"
              placeholder="Seu nome completo"
              className="pl-10"
              value={userType === "student" ? studentData.name : instructorData.name}
              onChange={(e) => {
                if (userType === "student") {
                  setStudentData(prev => ({ ...prev, name: e.target.value }))
                } else {
                  setInstructorData(prev => ({ ...prev, name: e.target.value }))
                }
              }}
            />
          </div>
        </div>

        <div className="space-y-2">
          <Label htmlFor="email">E-mail *</Label>
          <div className="relative">
            <Mail className="absolute left-3 top-3 h-4 w-4 text-gray-400" />
            <Input
              id="email"
              type="email"
              placeholder="seu@email.com"
              className="pl-10"
              value={userType === "student" ? studentData.email : instructorData.email}
              onChange={(e) => {
                if (userType === "student") {
                  setStudentData(prev => ({ ...prev, email: e.target.value }))
                } else {
                  setInstructorData(prev => ({ ...prev, email: e.target.value }))
                }
              }}
            />
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div className="space-y-2">
          <Label htmlFor="password">Senha *</Label>
          <div className="relative">
            <Lock className="absolute left-3 top-3 h-4 w-4 text-gray-400" />
            <Input
              id="password"
              type={showPassword ? "text" : "password"}
              placeholder="Mínimo 6 caracteres"
              className="pl-10 pr-10"
              value={userType === "student" ? studentData.password : instructorData.password}
              onChange={(e) => {
                if (userType === "student") {
                  setStudentData(prev => ({ ...prev, password: e.target.value }))
                } else {
                  setInstructorData(prev => ({ ...prev, password: e.target.value }))
                }
              }}
            />
            <Button
              type="button"
              variant="ghost"
              size="sm"
              className="absolute right-0 top-0 h-full px-3 py-2 hover:bg-transparent"
              onClick={() => setShowPassword(!showPassword)}
            >
              {showPassword ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
            </Button>
          </div>
        </div>

        <div className="space-y-2">
          <Label htmlFor="confirmPassword">Confirmar Senha *</Label>
          <div className="relative">
            <Lock className="absolute left-3 top-3 h-4 w-4 text-gray-400" />
            <Input
              id="confirmPassword"
              type={showConfirmPassword ? "text" : "password"}
              placeholder="Confirme sua senha"
              className="pl-10 pr-10"
              value={userType === "student" ? studentData.confirmPassword : instructorData.confirmPassword}
              onChange={(e) => {
                if (userType === "student") {
                  setStudentData(prev => ({ ...prev, confirmPassword: e.target.value }))
                } else {
                  setInstructorData(prev => ({ ...prev, confirmPassword: e.target.value }))
                }
              }}
            />
            <Button
              type="button"
              variant="ghost"
              size="sm"
              className="absolute right-0 top-0 h-full px-3 py-2 hover:bg-transparent"
              onClick={() => setShowConfirmPassword(!showConfirmPassword)}
            >
              {showConfirmPassword ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
            </Button>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div className="space-y-2">
          <Label htmlFor="phone">Telefone</Label>
          <Input
            id="phone"
            placeholder="(11) 99999-9999"
            value={userType === "student" ? studentData.phone : instructorData.phone}
            onChange={(e) => {
              if (userType === "student") {
                setStudentData(prev => ({ ...prev, phone: e.target.value }))
              } else {
                setInstructorData(prev => ({ ...prev, phone: e.target.value }))
              }
            }}
          />
        </div>

        <div className="space-y-2">
          <Label htmlFor="city">Cidade</Label>
          <div className="relative">
            <MapPin className="absolute left-3 top-3 h-4 w-4 text-gray-400" />
            <Input
              id="city"
              placeholder="São Paulo, SP"
              className="pl-10"
              value={userType === "student" ? studentData.city : instructorData.city}
              onChange={(e) => {
                if (userType === "student") {
                  setStudentData(prev => ({ ...prev, city: e.target.value }))
                } else {
                  setInstructorData(prev => ({ ...prev, city: e.target.value }))
                }
              }}
            />
          </div>
        </div>
      </div>
    </div>
  )

  const renderStep2Student = () => (
    <div className="space-y-6">
      <div className="space-y-2">
        <Label htmlFor="experience">Nível de Experiência *</Label>
        <Select value={studentData.experience} onValueChange={(value) => setStudentData(prev => ({ ...prev, experience: value }))}>
          <SelectTrigger>
            <SelectValue placeholder="Selecione seu nível" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="iniciante">Iniciante (0-1 anos)</SelectItem>
            <SelectItem value="junior">Júnior (1-3 anos)</SelectItem>
            <SelectItem value="pleno">Pleno (3-5 anos)</SelectItem>
            <SelectItem value="senior">Sênior (5+ anos)</SelectItem>
          </SelectContent>
        </Select>
      </div>

      <div className="space-y-3">
        <Label>Áreas de Interesse * (selecione pelo menos uma)</Label>
        <div className="grid grid-cols-2 gap-2">
          {interests.map(interest => (
            <div key={interest} className="flex items-center space-x-2">
              <Checkbox
                id={interest}
                checked={studentData.interests.includes(interest)}
                onCheckedChange={() => handleInterestToggle(interest)}
              />
              <Label htmlFor={interest} className="text-sm">{interest}</Label>
            </div>
          ))}
        </div>
      </div>

      <div className="space-y-2">
        <Label htmlFor="goals">Objetivos Profissionais</Label>
        <Textarea
          id="goals"
          placeholder="Descreva seus objetivos e o que espera alcançar na plataforma..."
          value={studentData.goals}
          onChange={(e) => setStudentData(prev => ({ ...prev, goals: e.target.value }))}
        />
      </div>
    </div>
  )

  const renderStep2Instructor = () => (
    <div className="space-y-6">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div className="space-y-2">
          <Label htmlFor="company">Empresa Atual *</Label>
          <div className="relative">
            <Briefcase className="absolute left-3 top-3 h-4 w-4 text-gray-400" />
            <Input
              id="company"
              placeholder="Google, Microsoft, etc."
              className="pl-10"
              value={instructorData.company}
              onChange={(e) => setInstructorData(prev => ({ ...prev, company: e.target.value }))}
            />
          </div>
        </div>

        <div className="space-y-2">
          <Label htmlFor="position">Cargo *</Label>
          <Input
            id="position"
            placeholder="Senior Developer, Tech Lead, etc."
            value={instructorData.position}
            onChange={(e) => setInstructorData(prev => ({ ...prev, position: e.target.value }))}
          />
        </div>
      </div>

      <div className="space-y-2">
        <Label htmlFor="experience">Anos de Experiência</Label>
        <Select value={instructorData.experience} onValueChange={(value) => setInstructorData(prev => ({ ...prev, experience: value }))}>
          <SelectTrigger>
            <SelectValue placeholder="Selecione" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="3-5">3-5 anos</SelectItem>
            <SelectItem value="5-8">5-8 anos</SelectItem>
            <SelectItem value="8-12">8-12 anos</SelectItem>
            <SelectItem value="12+">12+ anos</SelectItem>
          </SelectContent>
        </Select>
      </div>

      <div className="space-y-3">
        <Label>Especialidades * (selecione suas áreas de expertise)</Label>
        <div className="grid grid-cols-2 gap-2">
          {specialties.map(specialty => (
            <div key={specialty} className="flex items-center space-x-2">
              <Checkbox
                id={specialty}
                checked={instructorData.specialties.includes(specialty)}
                onCheckedChange={() => handleSpecialtyToggle(specialty)}
              />
              <Label htmlFor={specialty} className="text-sm">{specialty}</Label>
            </div>
          ))}
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div className="space-y-2">
          <Label htmlFor="linkedin">LinkedIn</Label>
          <Input
            id="linkedin"
            placeholder="linkedin.com/in/seuperfil"
            value={instructorData.linkedin}
            onChange={(e) => setInstructorData(prev => ({ ...prev, linkedin: e.target.value }))}
          />
        </div>

        <div className="space-y-2">
          <Label htmlFor="hourlyRate">Valor por Hora (R$)</Label>
          <Input
            id="hourlyRate"
            placeholder="150"
            value={instructorData.hourlyRate}
            onChange={(e) => setInstructorData(prev => ({ ...prev, hourlyRate: e.target.value }))}
          />
        </div>
      </div>

      <div className="space-y-2">
        <Label htmlFor="bio">Bio Profissional</Label>
        <Textarea
          id="bio"
          placeholder="Conte um pouco sobre sua experiência, conquistas e como pode ajudar os alunos..."
          value={instructorData.bio}
          onChange={(e) => setInstructorData(prev => ({ ...prev, bio: e.target.value }))}
        />
      </div>
    </div>
  )

  const renderStep3 = () => (
    <div className="space-y-6 text-center">
      <div className="mx-auto w-16 h-16 bg-green-100 rounded-full flex items-center justify-center">
        <CheckCircle className="h-8 w-8 text-green-600" />
      </div>
      
      <div>
        <h3 className="text-xl font-semibold mb-2">Quase pronto!</h3>
        <p className="text-gray-600">
          Revise suas informações e aceite os termos para finalizar seu cadastro
        </p>
      </div>

      <div className="bg-gray-50 p-4 rounded-lg text-left space-y-2">
        <div className="flex justify-between">
          <span className="font-medium">Nome:</span>
          <span>{userType === "student" ? studentData.name : instructorData.name}</span>
        </div>
        <div className="flex justify-between">
          <span className="font-medium">E-mail:</span>
          <span>{userType === "student" ? studentData.email : instructorData.email}</span>
        </div>
        <div className="flex justify-between">
          <span className="font-medium">Tipo:</span>
          <Badge variant="default">
            {userType === "student" ? "Aluno" : "Instrutor"}
          </Badge>
        </div>
        {userType === "student" ? (
          <>
            <div className="flex justify-between">
              <span className="font-medium">Experiência:</span>
              <span className="capitalize">{studentData.experience}</span>
            </div>
            <div className="flex justify-between">
              <span className="font-medium">Interesses:</span>
              <span>{studentData.interests.length} selecionados</span>
            </div>
          </>
        ) : (
          <>
            <div className="flex justify-between">
              <span className="font-medium">Empresa:</span>
              <span>{instructorData.company}</span>
            </div>
            <div className="flex justify-between">
              <span className="font-medium">Cargo:</span>
              <span>{instructorData.position}</span>
            </div>
            <div className="flex justify-between">
              <span className="font-medium">Especialidades:</span>
              <span>{instructorData.specialties.length} selecionadas</span>
            </div>
          </>
        )}
      </div>

      <div className="flex items-center space-x-2 justify-center">
        <Checkbox
          id="terms"
          checked={userType === "student" ? studentData.agreeTerms : instructorData.agreeTerms}
          onCheckedChange={(checked) => {
            if (userType === "student") {
              setStudentData(prev => ({ ...prev, agreeTerms: checked as boolean }))
            } else {
              setInstructorData(prev => ({ ...prev, agreeTerms: checked as boolean }))
            }
          }}
        />
        <Label htmlFor="terms" className="text-sm">
          Aceito os{" "}
          <Link href="#" className="text-blue-600 hover:underline">
            Termos de Uso
          </Link>{" "}
          e{" "}
          <Link href="#" className="text-blue-600 hover:underline">
            Política de Privacidade
          </Link>
        </Label>
      </div>
    </div>
  )

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-indigo-50 to-purple-50 flex items-center justify-center p-4">
      <div className="w-full max-w-4xl">
        <Card className="shadow-2xl border-0 bg-white/80 backdrop-blur-sm">
          <CardHeader className="text-center pb-4">
            <div className="flex items-center justify-center gap-3 mb-4">
              <div className="p-2 bg-blue-600 rounded-lg">
                <Code2 className="h-6 w-6 text-white" />
              </div>
              <h1 className="text-2xl font-bold bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
                Carreira360
              </h1>
            </div>
            <CardTitle className="text-2xl font-bold">Criar Conta</CardTitle>
            <CardDescription>
              Junte-se à maior plataforma de preparação para carreira em tech
            </CardDescription>
          </CardHeader>
          
          <CardContent className="space-y-6">
            {/* Progress Steps */}
            <div className="flex items-center justify-center space-x-4 mb-8">
              {[1, 2, 3].map((step) => (
                <div key={step} className="flex items-center">
                  <div className={`w-8 h-8 rounded-full flex items-center justify-center text-sm font-medium ${
                    currentStep >= step 
                      ? 'bg-blue-600 text-white' 
                      : 'bg-gray-200 text-gray-600'
                  }`}>
                    {currentStep > step ? <CheckCircle className="h-4 w-4" /> : step}
                  </div>
                  {step < 3 && (
                    <div className={`w-12 h-1 mx-2 ${
                      currentStep > step ? 'bg-blue-600' : 'bg-gray-200'
                    }`} />
                  )}
                </div>
              ))}
            </div>

            {/* User Type Selection */}
            {currentStep === 1 && (
              <div className="space-y-4">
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
            )}

            {/* Step Content */}
            {currentStep === 1 && renderStep1()}
            {currentStep === 2 && userType === "student" && renderStep2Student()}
            {currentStep === 2 && userType === "instructor" && renderStep2Instructor()}
            {currentStep === 3 && renderStep3()}

            {/* Navigation Buttons */}
            <div className="flex justify-between pt-6">
              <div>
                {currentStep > 1 && (
                  <Button variant="outline" onClick={() => setCurrentStep(currentStep - 1)}>
                    Voltar
                  </Button>
                )}
              </div>
              
              <div className="flex gap-2">
                {currentStep < 3 ? (
                  <Button onClick={handleNextStep} className="bg-gradient-to-r from-blue-600 to-purple-600">
                    Próximo
                    <ArrowRight className="h-4 w-4 ml-2" />
                  </Button>
                ) : (
                  <Button 
                    onClick={handleRegister} 
                    className="bg-gradient-to-r from-green-600 to-blue-600"
                    disabled={isLoading}
                  >
                    {isLoading ? (
                      <div className="flex items-center gap-2">
                        <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin" />
                        Criando conta...
                      </div>
                    ) : (
                      "Criar Conta"
                    )}
                  </Button>
                )}
              </div>
            </div>

            <Separator />

            <div className="text-center">
              <p className="text-sm text-gray-600">
                Já tem uma conta?{" "}
                <Link href="/" className="text-blue-600 hover:underline font-medium">
                  Faça login aqui
                </Link>
              </p>
            </div>
          </CardContent>
        </Card>
      </div>
      <Toaster />
    </div>
  )
}
