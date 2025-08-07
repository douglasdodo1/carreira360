"use client"

import { SidebarHeader } from "@/components/ui/sidebar"
import {
  Sidebar,
  SidebarContent,
  SidebarGroup,
  SidebarGroupContent,
  SidebarGroupLabel,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
} from "@/components/ui/sidebar"
import { Home, FileText, MessageSquare, Video, Map, Linkedin, Code2, Users, BarChart3, Settings, BookOpen, Calendar } from 'lucide-react'
import Link from "next/link"
import { useState, useEffect } from "react"
import { usePathname } from "next/navigation"
import { toast } from "@/hooks/use-toast"
import { Badge } from "@/components/ui/badge"

const studentMenuItems = [
  {
    title: "Dashboard",
    url: "/dashboard",
    icon: Home,
  },
  {
    title: "Currículo Automatizado",
    url: "/curriculo",
    icon: FileText,
  },
  {
    title: "Entrevista Simulada",
    url: "/entrevista",
    icon: MessageSquare,
  },
  {
    title: "Entrevista com Mentor",
    url: "/entrevista-mentor",
    icon: Video,
  },
  {
    title: "Roadmap Personalizado",
    url: "/roadmap",
    icon: Map,
  },
  {
    title: "Mentoria LinkedIn",
    url: "/mentoria",
    icon: Linkedin,
  },
]

const instructorMenuItems = [
  {
    title: "Dashboard Admin",
    url: "/admin",
    icon: BarChart3,
  },
  {
    title: "Gerenciar Alunos",
    url: "/admin/students",
    icon: Users,
  },
  {
    title: "Sessões de Mentoria",
    url: "/admin/sessions",
    icon: Video,
  },
  {
    title: "Cursos e Materiais",
    url: "/admin/courses",
    icon: BookOpen,
  },
  {
    title: "Agenda",
    url: "/admin/calendar",
    icon: Calendar,
  },
  {
    title: "Configurações",
    url: "/admin/settings",
    icon: Settings,
  },
]

export function AppSidebar() {
  const [userType, setUserType] = useState<"student" | "instructor">("student")
  const [notifications, setNotifications] = useState({
    curriculo: 2,
    entrevista: 1,
    roadmap: 3,
    mentoria: 1,
    admin: 5,
    students: 12,
    sessions: 3
  })

  const [userProgress, setUserProgress] = useState({
    level: 12,
    xp: 2450,
    nextLevelXp: 3000
  })

  const pathname = usePathname()

  useEffect(() => {
    // Verificar tipo de usuário do localStorage
    const savedUserType = localStorage.getItem("userType")
    if (savedUserType) {
      setUserType(savedUserType as "student" | "instructor")
    }
  }, [])

  const handleMenuClick = (url: string, title: string) => {
    if (pathname !== url) {
      toast({
        title: `Navegando para ${title}`,
        description: "Carregando conteúdo...",
        duration: 1500
      })
    }
  }

  const clearNotification = (page: string) => {
    setNotifications(prev => ({
      ...prev,
      [page]: 0
    }))
  }

  const menuItems = userType === "instructor" ? instructorMenuItems : studentMenuItems

  return (
    <Sidebar>
      <SidebarHeader>
        <div className="flex items-center justify-between px-2 py-2">
          <div className="flex items-center gap-2">
            <Code2 className="h-6 w-6 text-blue-600" />
            <span className="font-bold text-lg">Carreira360</span>
          </div>
          {userType === "student" && (
            <div className="flex items-center gap-2">
              <span className="font-semibold text-xs">Nível {userProgress.level}</span>
              <span className="font-semibold text-xs">{userProgress.xp}/{userProgress.nextLevelXp} XP</span>
            </div>
          )}
        </div>
        
        {/* Indicador do tipo de usuário */}
        <div className="px-2 pb-2">
          <Badge variant={userType === "instructor" ? "default" : "secondary"} className="w-full justify-center">
            {userType === "instructor" ? "👨‍🏫 Instrutor" : "🎓 Aluno"}
          </Badge>
        </div>
      </SidebarHeader>
      
      <SidebarContent>
        <SidebarGroup>
          <SidebarGroupLabel>
            {userType === "instructor" ? "Painel Administrativo" : "Menu Principal"}
          </SidebarGroupLabel>
          <SidebarGroupContent>
            <SidebarMenu>
              {menuItems.map((item) => {
                const notificationKey = item.url.replace("/admin/", "").replace("/", "") || "admin"
                const hasNotifications = notifications[notificationKey as keyof typeof notifications] > 0
                
                return (
                  <SidebarMenuItem key={item.title} className={pathname === item.url ? "bg-blue-100" : ""}>
                    <SidebarMenuButton asChild onClick={() => handleMenuClick(item.url, item.title)}>
                      <Link href={item.url}>
                        <div className="flex items-center gap-2 w-full">
                          <item.icon />
                          <span>{item.title}</span>
                          {hasNotifications && (
                            <Badge variant="destructive" className="ml-auto text-xs">
                              {notifications[notificationKey as keyof typeof notifications]}
                            </Badge>
                          )}
                        </div>
                      </Link>
                    </SidebarMenuButton>
                  </SidebarMenuItem>
                )
              })}
            </SidebarMenu>
          </SidebarGroupContent>
        </SidebarGroup>

        {/* Seção adicional para instrutores */}
        {userType === "instructor" && (
          <SidebarGroup>
            <SidebarGroupLabel>Estatísticas Rápidas</SidebarGroupLabel>
            <SidebarGroupContent>
              <div className="px-2 space-y-2 text-sm">
                <div className="flex justify-between">
                  <span>Alunos Ativos:</span>
                  <span className="font-semibold">892</span>
                </div>
                <div className="flex justify-between">
                  <span>Sessões Hoje:</span>
                  <span className="font-semibold">5</span>
                </div>
                <div className="flex justify-between">
                  <span>Avaliação:</span>
                  <span className="font-semibold">4.8⭐</span>
                </div>
                <div className="flex justify-between">
                  <span>Receita Mês:</span>
                  <span className="font-semibold text-green-600">R$ 4.5k</span>
                </div>
              </div>
            </SidebarGroupContent>
          </SidebarGroup>
        )}
      </SidebarContent>
    </Sidebar>
  )
}
