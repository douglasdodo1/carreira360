"use client"

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Progress } from "@/components/ui/progress"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { BookOpen, Users, Star, DollarSign, Plus, Edit, Trash2, Eye, Play, Upload, Download, BarChart3 } from 'lucide-react'
import { useState } from "react"
import { toast } from "@/hooks/use-toast"
import { Toaster } from "@/components/ui/toaster"
import { Dialog, DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogTitle } from "@/components/ui/dialog"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"

export default function CoursesPage() {
  const [showCreateCourse, setShowCreateCourse] = useState(false)
  const [showCourseDetails, setShowCourseDetails] = useState(false)
  const [selectedCourse, setSelectedCourse] = useState<any>(null)

  const [newCourse, setNewCourse] = useState({
    title: "",
    description: "",
    category: "",
    difficulty: "",
    duration: "",
    price: "",
    thumbnail: ""
  })

  const [courses, setCourses] = useState([
    {
      id: 1,
      title: "React Fundamentals",
      description: "Aprenda os conceitos fundamentais do React do zero",
      category: "Frontend",
      difficulty: "Iniciante",
      duration: "8 horas",
      price: 299,
      students: 234,
      completion: 78,
      rating: 4.7,
      status: "published",
      revenue: 12450,
      lessons: 24,
      createdAt: "2024-01-15",
      thumbnail: "/placeholder.svg?height=200&width=300&text=React+Course"
    },
    {
      id: 2,
      title: "System Design Interview",
      description: "Prepare-se para entrevistas de system design",
      category: "Interview Prep",
      difficulty: "Avançado",
      duration: "12 horas",
      price: 499,
      students: 156,
      completion: 65,
      rating: 4.9,
      status: "published",
      revenue: 8900,
      lessons: 18,
      createdAt: "2024-01-10",
      thumbnail: "/placeholder.svg?height=200&width=300&text=System+Design"
    },
    {
      id: 3,
      title: "Advanced JavaScript",
      description: "Conceitos avançados de JavaScript e ES6+",
      category: "Programming",
      difficulty: "Intermediário",
      duration: "10 horas",
      price: 399,
      students: 89,
      completion: 45,
      rating: 4.5,
      status: "draft",
      revenue: 0,
      lessons: 32,
      createdAt: "2024-01-20",
      thumbnail: "/placeholder.svg?height=200&width=300&text=JavaScript"
    },
    {
      id: 4,
      title: "Node.js Backend Development",
      description: "Construa APIs robustas com Node.js e Express",
      category: "Backend",
      difficulty: "Intermediário",
      duration: "15 horas",
      price: 449,
      students: 178,
      completion: 82,
      rating: 4.8,
      status: "published",
      revenue: 15680,
      lessons: 28,
      createdAt: "2024-01-05",
      thumbnail: "/placeholder.svg?height=200&width=300&text=Node.js"
    }
  ])

  const handleCreateCourse = () => {
    if (!newCourse.title || !newCourse.description || !newCourse.category) {
      toast({
        title: "Campos obrigatórios",
        description: "Preencha pelo menos título, descrição e categoria",
        variant: "destructive"
      })
      return
    }

    const course = {
      id: courses.length + 1,
      title: newCourse.title,
      description: newCourse.description,
      category: newCourse.category,
      difficulty: newCourse.difficulty || "Iniciante",
      duration: newCourse.duration || "4 horas",
      price: parseInt(newCourse.price) || 199,
      students: 0,
      completion: 0,
      rating: 0,
      status: "draft" as const,
      revenue: 0,
      lessons: 0,
      createdAt: new Date().toISOString().split('T')[0],
      thumbnail: "/placeholder.svg?height=200&width=300&text=New+Course"
    }

    setCourses(prev => [...prev, course])
    setNewCourse({
      title: "",
      description: "",
      category: "",
      difficulty: "",
      duration: "",
      price: "",
      thumbnail: ""
    })
    setShowCreateCourse(false)

    toast({
      title: "Curso criado!",
      description: "Novo curso foi criado como rascunho",
      duration: 3000
    })
  }

  const handlePublishCourse = (courseId: number) => {
    setCourses(prev => prev.map(course =>
      course.id === courseId
        ? { ...course, status: "published" as const }
        : course
    ))

    toast({
      title: "Curso publicado!",
      description: "O curso está agora disponível para os alunos",
      duration: 3000
    })
  }

  const handleUnpublishCourse = (courseId: number) => {
    setCourses(prev => prev.map(course =>
      course.id === courseId
        ? { ...course, status: "draft" as const }
        : course
    ))

    toast({
      title: "Curso despublicado",
      description: "O curso foi removido da lista pública",
      duration: 3000
    })
  }

  const handleDeleteCourse = (courseId: number) => {
    setCourses(prev => prev.filter(course => course.id !== courseId))

    toast({
      title: "Curso excluído",
      description: "O curso foi removido permanentemente",
      duration: 3000
    })
  }

  const handleViewCourse = (course: any) => {
    setSelectedCourse(course)
    setShowCourseDetails(true)
  }

  const totalRevenue = courses.reduce((sum, course) => sum + course.revenue, 0)
  const totalStudents = courses.reduce((sum, course) => sum + course.students, 0)
  const avgRating = courses.filter(c => c.rating > 0).reduce((sum, c, _, arr) => sum + c.rating / arr.length, 0)

  const CreateCourseDialog = () => (
    <Dialog open={showCreateCourse} onOpenChange={setShowCreateCourse}>
      <DialogContent className="max-w-2xl">
        <DialogHeader>
          <DialogTitle>Criar Novo Curso</DialogTitle>
          <DialogDescription>
            Preencha as informações básicas do seu novo curso
          </DialogDescription>
        </DialogHeader>
        <div className="grid gap-4 py-4">
          <div className="space-y-2">
            <Label htmlFor="courseTitle">Título do Curso *</Label>
            <Input
              id="courseTitle"
              placeholder="Ex: React Fundamentals"
              value={newCourse.title}
              onChange={(e) => setNewCourse(prev => ({ ...prev, title: e.target.value }))}
            />
          </div>
          <div className="space-y-2">
            <Label htmlFor="courseDescription">Descrição *</Label>
            <Textarea
              id="courseDescription"
              placeholder="Descreva o que os alunos vão aprender..."
              value={newCourse.description}
              onChange={(e) => setNewCourse(prev => ({ ...prev, description: e.target.value }))}
            />
          </div>
          <div className="grid grid-cols-2 gap-4">
            <div className="space-y-2">
              <Label htmlFor="courseCategory">Categoria *</Label>
              <Select value={newCourse.category} onValueChange={(value) => setNewCourse(prev => ({ ...prev, category: value }))}>
                <SelectTrigger>
                  <SelectValue placeholder="Selecione a categoria" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="Frontend">Frontend</SelectItem>
                  <SelectItem value="Backend">Backend</SelectItem>
                  <SelectItem value="Full Stack">Full Stack</SelectItem>
                  <SelectItem value="Mobile">Mobile</SelectItem>
                  <SelectItem value="DevOps">DevOps</SelectItem>
                  <SelectItem value="Data Science">Data Science</SelectItem>
                  <SelectItem value="Interview Prep">Interview Prep</SelectItem>
                  <SelectItem value="Programming">Programming</SelectItem>
                </SelectContent>
              </Select>
            </div>
            <div className="space-y-2">
              <Label htmlFor="courseDifficulty">Nível de Dificuldade</Label>
              <Select value={newCourse.difficulty} onValueChange={(value) => setNewCourse(prev => ({ ...prev, difficulty: value }))}>
                <SelectTrigger>
                  <SelectValue placeholder="Selecione o nível" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="Iniciante">Iniciante</SelectItem>
                  <SelectItem value="Intermediário">Intermediário</SelectItem>
                  <SelectItem value="Avançado">Avançado</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </div>
          <div className="grid grid-cols-2 gap-4">
            <div className="space-y-2">
              <Label htmlFor="courseDuration">Duração (horas)</Label>
              <Input
                id="courseDuration"
                placeholder="8"
                value={newCourse.duration}
                onChange={(e) => setNewCourse(prev => ({ ...prev, duration: e.target.value }))}
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="coursePrice">Preço (R$)</Label>
              <Input
                id="coursePrice"
                placeholder="299"
                value={newCourse.price}
                onChange={(e) => setNewCourse(prev => ({ ...prev, price: e.target.value }))}
              />
            </div>
          </div>
        </div>
        <DialogFooter>
          <Button variant="outline" onClick={() => setShowCreateCourse(false)}>
            Cancelar
          </Button>
          <Button onClick={handleCreateCourse}>
            Criar Curso
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  )

  const CourseDetailsDialog = () => (
    <Dialog open={showCourseDetails} onOpenChange={setShowCourseDetails}>
      <DialogContent className="max-w-4xl max-h-[90vh] overflow-y-auto">
        <DialogHeader>
          <DialogTitle className="flex items-center gap-3">
            <BookOpen className="h-6 w-6" />
            <div>
              <h3 className="text-xl font-semibold">{selectedCourse?.title}</h3>
              <p className="text-muted-foreground">{selectedCourse?.category}</p>
            </div>
          </DialogTitle>
        </DialogHeader>
        
        {selectedCourse && (
          <Tabs defaultValue="overview" className="w-full">
            <TabsList className="grid w-full grid-cols-4">
              <TabsTrigger value="overview">Visão Geral</TabsTrigger>
              <TabsTrigger value="content">Conteúdo</TabsTrigger>
              <TabsTrigger value="students">Alunos</TabsTrigger>
              <TabsTrigger value="analytics">Analytics</TabsTrigger>
            </TabsList>
            
            <TabsContent value="overview" className="space-y-4">
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                <Card>
                  <CardHeader className="pb-2">
                    <CardTitle className="text-sm">Alunos Inscritos</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="text-2xl font-bold">{selectedCourse.students}</div>
                    <p className="text-xs text-muted-foreground">Total de inscrições</p>
                  </CardContent>
                </Card>
                
                <Card>
                  <CardHeader className="pb-2">
                    <CardTitle className="text-sm">Taxa de Conclusão</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="text-2xl font-bold">{selectedCourse.completion}%</div>
                    <Progress value={selectedCourse.completion} className="mt-2" />
                  </CardContent>
                </Card>
                
                <Card>
                  <CardHeader className="pb-2">
                    <CardTitle className="text-sm">Receita Gerada</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="text-2xl font-bold text-green-600">
                      R$ {selectedCourse.revenue.toLocaleString()}
                    </div>
                    <p className="text-xs text-muted-foreground">Total arrecadado</p>
                  </CardContent>
                </Card>
              </div>
              
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <Card>
                  <CardHeader>
                    <CardTitle className="text-lg">Informações do Curso</CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-3">
                    <div className="flex justify-between">
                      <span className="text-sm font-medium">Dificuldade:</span>
                      <Badge variant="outline">{selectedCourse.difficulty}</Badge>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-sm font-medium">Duração:</span>
                      <span className="text-sm">{selectedCourse.duration}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-sm font-medium">Aulas:</span>
                      <span className="text-sm">{selectedCourse.lessons} lições</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-sm font-medium">Preço:</span>
                      <span className="text-sm font-medium text-green-600">R$ {selectedCourse.price}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-sm font-medium">Criado em:</span>
                      <span className="text-sm">{new Date(selectedCourse.createdAt).toLocaleDateString('pt-BR')}</span>
                    </div>
                  </CardContent>
                </Card>
                
                <Card>
                  <CardHeader>
                    <CardTitle className="text-lg">Avaliações</CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-3">
                    <div className="flex items-center gap-2">
                      <div className="flex items-center gap-1">
                        {[1, 2, 3, 4, 5].map((star) => (
                          <Star
                            key={star}
                            className={`h-4 w-4 ${
                              star <= selectedCourse.rating
                                ? 'text-yellow-500 fill-current'
                                : 'text-gray-300'
                            }`}
                          />
                        ))}
                      </div>
                      <span className="text-lg font-semibold">{selectedCourse.rating}</span>
                    </div>
                    <p className="text-sm text-muted-foreground">
                      Baseado em {Math.floor(selectedCourse.students * 0.7)} avaliações
                    </p>
                    <div className="space-y-2">
                      {[5, 4, 3, 2, 1].map((rating) => (
                        <div key={rating} className="flex items-center gap-2">
                          <span className="text-xs w-2">{rating}</span>
                          <Star className="h-3 w-3 text-yellow-500 fill-current" />
                          <Progress
                            value={rating === 5 ? 70 : rating === 4 ? 20 : rating === 3 ? 8 : rating === 2 ? 2 : 0}
                            className="flex-1 h-2"
                          />
                          <span className="text-xs text-muted-foreground w-8">
                            {rating === 5 ? '70%' : rating === 4 ? '20%' : rating === 3 ? '8%' : rating === 2 ? '2%' : '0%'}
                          </span>
                        </div>
                      ))}
                    </div>
                  </CardContent>
                </Card>
              </div>
            </TabsContent>
            
            <TabsContent value="content" className="space-y-4">
              <Card>
                <CardHeader>
                  <CardTitle className="text-lg">Estrutura do Curso</CardTitle>
                  <CardDescription>
                    {selectedCourse.lessons} lições • {selectedCourse.duration}
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="space-y-3">
                    {[
                      { title: "Introdução ao React", duration: "15 min", type: "video" },
                      { title: "Componentes e Props", duration: "25 min", type: "video" },
                      { title: "Estado e Lifecycle", duration: "30 min", type: "video" },
                      { title: "Exercício Prático", duration: "45 min", type: "exercise" },
                      { title: "Hooks Básicos", duration: "35 min", type: "video" },
                      { title: "Quiz de Revisão", duration: "10 min", type: "quiz" }
                    ].map((lesson, index) => (
                      <div key={index} className="flex items-center justify-between p-3 border rounded-lg">
                        <div className="flex items-center gap-3">
                          <div className="w-8 h-8 bg-blue-100 rounded-full flex items-center justify-center">
                            {lesson.type === 'video' && <Play className="h-4 w-4 text-blue-600" />}
                            {lesson.type === 'exercise' && <Edit className="h-4 w-4 text-green-600" />}
                            {lesson.type === 'quiz' && <BarChart3 className="h-4 w-4 text-purple-600" />}
                          </div>
                          <div>
                            <p className="font-medium text-sm">{lesson.title}</p>
                            <p className="text-xs text-muted-foreground">{lesson.duration}</p>
                          </div>
                        </div>
                        <Button size="sm" variant="ghost">
                          <Edit className="h-4 w-4" />
                        </Button>
                      </div>
                    ))}
                  </div>
                  <div className="mt-4 flex gap-2">
                    <Button>
                      <Plus className="h-4 w-4 mr-2" />
                      Adicionar Lição
                    </Button>
                    <Button variant="outline">
                      <Upload className="h-4 w-4 mr-2" />
                      Upload de Vídeo
                    </Button>
                  </div>
                </CardContent>
              </Card>
            </TabsContent>
            
            <TabsContent value="students" className="space-y-4">
              <Card>
                <CardHeader>
                  <CardTitle className="text-lg">Alunos Inscritos</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-3">
                    {[
                      { name: "João Silva", progress: 85, joinDate: "2024-01-20", lastAccess: "2 horas atrás" },
                      { name: "Maria Santos", progress: 92, joinDate: "2024-01-18", lastAccess: "1 dia atrás" },
                      { name: "Pedro Costa", progress: 45, joinDate: "2024-01-25", lastAccess: "3 dias atrás" },
                      { name: "Ana Lima", progress: 100, joinDate: "2024-01-15", lastAccess: "5 horas atrás" }
                    ].map((student, index) => (
                      <div key={index} className="flex items-center justify-between p-3 border rounded-lg">
                        <div className="flex items-center gap-3">
                          <div className="w-10 h-10 bg-blue-100 rounded-full flex items-center justify-center">
                            <span className="text-sm font-medium text-blue-600">
                              {student.name.split(' ').map(n => n[0]).join('')}
                            </span>
                          </div>
                          <div>
                            <p className="font-medium text-sm">{student.name}</p>
                            <p className="text-xs text-muted-foreground">
                              Inscrito em {new Date(student.joinDate).toLocaleDateString('pt-BR')}
                            </p>
                          </div>
                        </div>
                        <div className="text-right">
                          <div className="flex items-center gap-2 mb-1">
                            <Progress value={student.progress} className="w-16" />
                            <span className="text-sm font-medium">{student.progress}%</span>
                          </div>
                          <p className="text-xs text-muted-foreground">{student.lastAccess}</p>
                        </div>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>
            </TabsContent>
            
            <TabsContent value="analytics" className="space-y-4">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <Card>
                  <CardHeader>
                    <CardTitle className="text-lg">Engajamento</CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    <div className="space-y-2">
                      <div className="flex justify-between text-sm">
                        <span>Taxa de conclusão</span>
                        <span className="font-medium">{selectedCourse.completion}%</span>
                      </div>
                      <Progress value={selectedCourse.completion} />
                    </div>
                    <div className="space-y-2">
                      <div className="flex justify-between text-sm">
                        <span>Tempo médio por lição</span>
                        <span className="font-medium">18 min</span>
                      </div>
                      <Progress value={75} />
                    </div>
                    <div className="space-y-2">
                      <div className="flex justify-between text-sm">
                        <span>Taxa de abandono</span>
                        <span className="font-medium">12%</span>
                      </div>
                      <Progress value={12} />
                    </div>
                  </CardContent>
                </Card>
                
                <Card>
                  <CardHeader>
                    <CardTitle className="text-lg">Performance Financeira</CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    <div className="space-y-2">
                      <div className="flex justify-between">
                        <span className="text-sm">Receita total</span>
                        <span className="font-medium text-green-600">
                          R$ {selectedCourse.revenue.toLocaleString()}
                        </span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-sm">Receita por aluno</span>
                        <span className="font-medium">
                          R$ {Math.round(selectedCourse.revenue / selectedCourse.students)}
                        </span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-sm">Crescimento mensal</span>
                        <span className="font-medium text-green-600">+23%</span>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </div>
            </TabsContent>
          </Tabs>
        )}
      </DialogContent>
    </Dialog>
  )

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold">Cursos e Materiais</h1>
          <p className="text-muted-foreground">
            Crie e gerencie seus cursos e materiais educacionais
          </p>
        </div>
        <Button onClick={() => setShowCreateCourse(true)}>
          <Plus className="h-4 w-4 mr-2" />
          Novo Curso
        </Button>
      </div>

      {/* Métricas */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium">Total de Cursos</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{courses.length}</div>
            <p className="text-xs text-muted-foreground">
              {courses.filter(c => c.status === "published").length} publicados
            </p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium">Total de Alunos</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{totalStudents}</div>
            <p className="text-xs text-green-600">+15% este mês</p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium">Receita Total</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">R$ {totalRevenue.toLocaleString()}</div>
            <p className="text-xs text-green-600">+28% este mês</p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium">Avaliação Média</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{avgRating.toFixed(1)}</div>
            <p className="text-xs text-muted-foreground">
              {courses.filter(c => c.rating > 0).length} cursos avaliados
            </p>
          </CardContent>
        </Card>
      </div>

      {/* Lista de Cursos */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {courses.map((course) => (
          <Card key={course.id} className="overflow-hidden">
            <div className="aspect-video bg-gray-100 relative">
              <img
                src={course.thumbnail || "/placeholder.svg"}
                alt={course.title}
                className="w-full h-full object-cover"
              />
              <div className="absolute top-2 right-2">
                <Badge variant={course.status === "published" ? "default" : "secondary"}>
                  {course.status === "published" ? "Publicado" : "Rascunho"}
                </Badge>
              </div>
            </div>
            <CardHeader>
              <div className="flex items-start justify-between">
                <div className="flex-1">
                  <CardTitle className="text-lg line-clamp-2">{course.title}</CardTitle>
                  <CardDescription className="line-clamp-2 mt-1">
                    {course.description}
                  </CardDescription>
                </div>
              </div>
              <div className="flex items-center gap-2 mt-2">
                <Badge variant="outline">{course.category}</Badge>
                <Badge variant="outline">{course.difficulty}</Badge>
                {course.rating > 0 && (
                  <div className="flex items-center gap-1">
                    <Star className="h-4 w-4 text-yellow-500 fill-current" />
                    <span className="text-sm">{course.rating}</span>
                  </div>
                )}
              </div>
            </CardHeader>
            <CardContent>
              <div className="space-y-3">
                <div className="flex justify-between text-sm">
                  <span>Alunos inscritos</span>
                  <span className="font-medium">{course.students}</span>
                </div>
                <div className="flex justify-between text-sm">
                  <span>Taxa de conclusão</span>
                  <span className="font-medium">{course.completion}%</span>
                </div>
                <Progress value={course.completion} />
                <div className="flex justify-between text-sm">
                  <span>Receita gerada</span>
                  <span className="font-medium text-green-600">
                    R$ {course.revenue.toLocaleString()}
                  </span>
                </div>
                <div className="flex gap-2 pt-2">
                  <Button size="sm" variant="outline" onClick={() => handleViewCourse(course)}>
                    <Eye className="h-4 w-4 mr-1" />
                    Ver
                  </Button>
                  <Button size="sm" variant="outline">
                    <Edit className="h-4 w-4 mr-1" />
                    Editar
                  </Button>
                  {course.status === "draft" ? (
                    <Button size="sm" onClick={() => handlePublishCourse(course.id)}>
                      Publicar
                    </Button>
                  ) : (
                    <Button size="sm" variant="outline" onClick={() => handleUnpublishCourse(course.id)}>
                      Despublicar
                    </Button>
                  )}
                </div>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      <CreateCourseDialog />
      <CourseDetailsDialog />
      <Toaster />
    </div>
  )
}
