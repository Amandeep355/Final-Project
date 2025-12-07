"use client"

import { Card, CardDescription, CardHeader, CardTitle, CardContent } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Progress } from "@/components/ui/progress"
import Link from "next/link"
import { useEffect, useState } from "react"

export default function HomePage() {
  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 })
  const [animatedStats, setAnimatedStats] = useState({
    hospitals: 0,
    patients: 0,
    staff: 0,
    uptime: 0,
  })

  const [techProgress, setTechProgress] = useState({
    react: 0,
    nextjs: 0,
    typescript: 0,
    tailwind: 0,
    nodejs: 0,
  })

  const [performanceMetrics, setPerformanceMetrics] = useState({
    responseTime: 0,
    throughput: 0,
    availability: 0,
    scalability: 0,
  })

  const [architectureData, setArchitectureData] = useState([
    { name: "Frontend", value: 0, color: "bg-primary" },
    { name: "Backend", value: 0, color: "bg-secondary" },
    { name: "Database", value: 0, color: "bg-accent" },
    { name: "Security", value: 0, color: "bg-chart-1" },
  ])

  const [scrollY, setScrollY] = useState(0)

  const [stats, setStats] = useState({
    hospitals: 50,
    patients: 10,
    efficiency: 95,
    uptime: 99,
  })

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      setMousePosition({
        x: (e.clientX / window.innerWidth) * 100,
        y: (e.clientY / window.innerHeight) * 100,
      })
    }

    const handleScroll = () => setScrollY(window.scrollY)

    window.addEventListener("mousemove", handleMouseMove)
    window.addEventListener("scroll", handleScroll)
    return () => {
      window.removeEventListener("mousemove", handleMouseMove)
      window.removeEventListener("scroll", handleScroll)
    }
  }, [])

  useEffect(() => {
    const animateStats = () => {
      const targets = { hospitals: 0, patients: 0, staff: 0, uptime: 0 }
      const duration = 2000
      const steps = 60
      const stepTime = duration / steps

      let currentStep = 0
      const timer = setInterval(() => {
        currentStep++
        const progress = currentStep / steps

        setAnimatedStats({
          hospitals: Math.floor(targets.hospitals * progress),
          patients: Math.floor(targets.patients * progress),
          staff: Math.floor(targets.staff * progress),
          uptime: Math.floor(targets.uptime * progress * 10) / 10,
        })

        if (currentStep >= steps) {
          clearInterval(timer)
          setAnimatedStats(targets)
        }
      }, stepTime)
    }

    const animateTechProgress = () => {
      const techTargets = { react: 95, nextjs: 90, typescript: 88, tailwind: 92, nodejs: 85 }
      const duration = 3000
      const steps = 60
      const stepTime = duration / steps

      let currentStep = 0
      const timer = setInterval(() => {
        currentStep++
        const progress = currentStep / steps

        setTechProgress({
          react: Math.floor(techTargets.react * progress),
          nextjs: Math.floor(techTargets.nextjs * progress),
          typescript: Math.floor(techTargets.typescript * progress),
          tailwind: Math.floor(techTargets.tailwind * progress),
          nodejs: Math.floor(techTargets.nodejs * progress),
        })

        if (currentStep >= steps) {
          clearInterval(timer)
          setTechProgress(techTargets)
        }
      }, stepTime)
    }

    const animatePerformanceMetrics = () => {
      const perfTargets = { responseTime: 0, throughput: 0, availability: 0, scalability: 0 }
      const duration = 2500
      const steps = 60
      const stepTime = duration / steps

      let currentStep = 0
      const timer = setInterval(() => {
        currentStep++
        const progress = currentStep / steps

        setPerformanceMetrics({
          responseTime: Math.floor(perfTargets.responseTime * progress),
          throughput: Math.floor(perfTargets.throughput * progress),
          availability: Math.floor(perfTargets.availability * progress * 100) / 100,
          scalability: Math.floor(perfTargets.scalability * progress),
        })

        if (currentStep >= steps) {
          clearInterval(timer)
          setPerformanceMetrics(perfTargets)
        }
      }, stepTime)
    }

    const animateArchitectureData = () => {
      const archTargets = [
        { name: "Frontend", value: 85, color: "bg-primary" },
        { name: "Backend", value: 92, color: "bg-secondary" },
        { name: "Database", value: 88, color: "bg-accent" },
        { name: "Security", value: 95, color: "bg-chart-1" },
      ]
      const duration = 3500
      const steps = 60
      const stepTime = duration / steps

      let currentStep = 0
      const timer = setInterval(() => {
        currentStep++
        const progress = currentStep / steps

        setArchitectureData(
          archTargets.map((item) => ({
            ...item,
            value: Math.floor(item.value * progress),
          })),
        )

        if (currentStep >= steps) {
          clearInterval(timer)
          setArchitectureData(archTargets)
        }
      }, stepTime)
    }

    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          if (entry.target.id === "stats-section") {
            animateStats()
          } else if (entry.target.id === "tech-section") {
            animateTechProgress()
          } else if (entry.target.id === "performance-section") {
            animatePerformanceMetrics()
          } else if (entry.target.id === "architecture-section") {
            animateArchitectureData()
          }
        }
      })
    })

    const statsSection = document.getElementById("stats-section")
    const techSection = document.getElementById("tech-section")
    const performanceSection = document.getElementById("performance-section")
    const architectureSection = document.getElementById("architecture-section")

    if (statsSection) observer.observe(statsSection)
    if (techSection) observer.observe(techSection)
    if (performanceSection) observer.observe(performanceSection)
    if (architectureSection) observer.observe(architectureSection)

    return () => observer.disconnect()
  }, [])

  return (
    <div className="min-h-screen bg-white overflow-hidden">
      <div className="fixed inset-0 pointer-events-none">
        <div
          className="absolute inset-0 opacity-20 transition-all duration-500"
          style={{
            background: `radial-gradient(circle at ${mousePosition.x}% ${mousePosition.y}%, rgba(34, 197, 94, 0.15) 0%, rgba(59, 130, 246, 0.1) 50%, transparent 70%)`,
            transform: `translateY(${scrollY * 0.1}px)`,
          }}
        />
        <div className="absolute inset-0">
          <div className="animate-float absolute top-20 left-10 w-3 h-3 bg-green-400/40 rounded-full"></div>
          <div className="animate-float-delayed absolute top-40 right-20 w-4 h-4 bg-blue-400/40 rounded-full"></div>
          <div className="animate-float-slow absolute bottom-40 left-1/4 w-2 h-2 bg-emerald-400/40 rounded-full"></div>
          <div className="animate-float absolute bottom-20 right-1/3 w-5 h-5 bg-teal-400/40 rounded-full"></div>
          <div className="animate-float-delayed absolute top-1/2 left-1/2 w-3 h-3 bg-green-500/40 rounded-full"></div>
        </div>
      </div>

      {/* Hero Section */}
      <section className="relative bg-white border-b border-green-200">
        <div className="absolute inset-0 opacity-10">
          <div className="absolute top-0 left-0 w-full h-full">
            <svg className="w-full h-full animate-pulse" viewBox="0 0 100 100" preserveAspectRatio="none">
              <defs>
                <pattern id="grid" width="10" height="10" patternUnits="userSpaceOnUse">
                  <path d="M 10 0 L 0 0 0 10" fill="none" stroke="currentColor" strokeWidth="0.3" />
                </pattern>
              </defs>
              <rect width="100" height="100" fill="url(#grid)" className="text-green-400/30" />
            </svg>
          </div>
        </div>

        <div className="container mx-auto px-4 py-24 relative z-10">
          <div className="text-center max-w-5xl mx-auto">
            <Badge className="mb-8 bg-primary text-primary-foreground px-6 py-2 text-sm font-medium animate-bounce">
              Final Year Project 2024-25
            </Badge>
            <h1 className="text-6xl md:text-8xl font-bold mb-8 text-gray-900 animate-fade-in leading-tight">
              Smart Hospital-Edge Platform
            </h1>
            <p className="text-xl md:text-2xl text-gray-600 mb-12 leading-relaxed animate-slide-up max-w-4xl mx-auto">
              A revolutionary healthcare management ecosystem engineered to transform hospital operations, elevate
              patient care coordination, and provide sophisticated city-wide health monitoring through cutting-edge
              technology solutions.
            </p>
            <div className="flex flex-col sm:flex-row gap-6 justify-center animate-slide-up delay-300">
              <Link href="/dashboard">
                <Button
                  size="lg"
                  className="bg-primary hover:bg-primary/90 text-primary-foreground px-10 py-4 text-lg font-semibold transform hover:scale-105 transition-all duration-300"
                >
                  Explore Platform
                </Button>
              </Link>
              <Link href="#about">
                <Button
                  variant="outline"
                  size="lg"
                  className="px-10 py-4 text-lg transform hover:scale-105 transition-all duration-300 bg-transparent"
                >
                  Discover More
                </Button>
              </Link>
            </div>
          </div>
        </div>
      </section>

      <section id="stats-section" className="py-20 bg-gradient-to-r from-primary/10 to-secondary/10">
        <div className="container mx-auto px-4">
          <div className="max-w-6xl mx-auto">
            <div className="text-center mb-16">
              <h2 className="text-4xl font-serif font-black text-foreground mb-6 bg-gradient-to-r from-primary to-secondary bg-clip-text text-transparent">
                Project Excellence Metrics
              </h2>
              <p className="text-xl text-muted-foreground max-w-4xl mx-auto leading-relaxed">
                Demonstrating technical excellence and innovation through comprehensive development metrics and
                performance indicators that showcase the sophistication of our healthcare management solution.
              </p>
            </div>

            <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8 mb-20">
              <Card className="bg-card border border-border hover:shadow-xl transition-all duration-300 transform hover:-translate-y-2">
                <CardContent className="p-8 text-center">
                  <div className="text-4xl md:text-5xl font-black text-primary mb-3 animate-counter">
                    {animatedStats.hospitals}+
                  </div>
                  <p className="text-foreground font-medium text-lg">Hospitals Supported</p>
                  <p className="text-muted-foreground text-sm mt-2">Scalable infrastructure</p>
                </CardContent>
              </Card>

              <Card className="bg-card border border-border hover:shadow-xl transition-all duration-300 transform hover:-translate-y-2">
                <CardContent className="p-8 text-center">
                  <div className="text-4xl md:text-5xl font-black text-secondary mb-3 animate-counter">
                    {animatedStats.patients}+
                  </div>
                  <p className="text-foreground font-medium text-lg">Patients Managed</p>
                  <p className="text-muted-foreground text-sm mt-2">Comprehensive care tracking</p>
                </CardContent>
              </Card>

              <Card className="bg-card border border-border hover:shadow-xl transition-all duration-300 transform hover:-translate-y-2">
                <CardContent className="p-8 text-center">
                  <div className="text-4xl md:text-5xl font-black text-accent mb-3 animate-counter">
                    {stats.efficiency}%
                  </div>
                  <p className="text-foreground font-medium text-lg">Efficiency Improvement</p>
                  <p className="text-muted-foreground text-sm mt-2">Optimized workflows</p>
                </CardContent>
              </Card>

              <Card className="bg-card border border-border hover:shadow-xl transition-all duration-300 transform hover:-translate-y-2">
                <CardContent className="p-8 text-center">
                  <div className="text-4xl md:text-5xl font-black text-chart-1 mb-3 animate-counter">
                    {stats.uptime}%
                  </div>
                  <p className="text-foreground font-medium text-lg">System Uptime</p>
                  <p className="text-muted-foreground text-sm mt-2">Enterprise reliability</p>
                </CardContent>
              </Card>
            </div>
          </div>
        </div>
      </section>

      <section id="performance-section" className="py-20 bg-gradient-to-r from-accent/10 to-chart-1/10">
        <div className="container mx-auto px-4">
          <div className="max-w-6xl mx-auto">
            <div className="text-center mb-16">
              <h2 className="text-4xl font-serif font-black text-foreground mb-6 bg-gradient-to-r from-accent to-chart-1 bg-clip-text text-transparent">
                System Performance Metrics
              </h2>
              <p className="text-xl text-muted-foreground max-w-4xl mx-auto leading-relaxed">
                Real-time performance indicators showcasing the efficiency and reliability of our healthcare platform
              </p>
            </div>

            <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8 mb-12">
              <Card className="text-center hover:shadow-xl transition-all duration-300 transform hover:-translate-y-2">
                <CardHeader>
                  <div className="relative">
                    <div className="w-20 h-20 mx-auto mb-4 relative">
                      <svg className="w-20 h-20 transform -rotate-90" viewBox="0 0 36 36">
                        <path
                          d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831"
                          fill="none"
                          stroke="#e5e7eb"
                          strokeWidth="2"
                        />
                        <path
                          d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831"
                          fill="none"
                          stroke="rgb(34, 197, 94)"
                          strokeWidth="2"
                          strokeDasharray={`${(performanceMetrics.responseTime / 200) * 100}, 100`}
                          className="animate-pulse"
                        />
                      </svg>
                      <div className="absolute inset-0 flex items-center justify-center">
                        <span className="text-lg font-bold text-primary">{performanceMetrics.responseTime}ms</span>
                      </div>
                    </div>
                    <CardTitle className="text-lg">Response Time</CardTitle>
                    <CardDescription>Average API response</CardDescription>
                  </div>
                </CardHeader>
              </Card>

              <Card className="text-center hover:shadow-xl transition-all duration-300 transform hover:-translate-y-2">
                <CardHeader>
                  <div className="relative">
                    <div className="w-20 h-20 mx-auto mb-4 relative">
                      <svg className="w-20 h-20 transform -rotate-90" viewBox="0 0 36 36">
                        <path
                          d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831"
                          fill="none"
                          stroke="#e5e7eb"
                          strokeWidth="2"
                        />
                        <path
                          d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831"
                          fill="none"
                          stroke="rgb(168, 85, 247)"
                          strokeWidth="2"
                          strokeDasharray={`${(performanceMetrics.throughput / 1200) * 100}, 100`}
                          className="animate-pulse"
                        />
                      </svg>
                      <div className="absolute inset-0 flex items-center justify-center">
                        <span className="text-lg font-bold text-secondary">{performanceMetrics.throughput}</span>
                      </div>
                    </div>
                    <CardTitle className="text-lg">Throughput</CardTitle>
                    <CardDescription>Requests per minute</CardDescription>
                  </div>
                </CardHeader>
              </Card>

              <Card className="text-center hover:shadow-xl transition-all duration-300 transform hover:-translate-y-2">
                <CardHeader>
                  <div className="relative">
                    <div className="w-20 h-20 mx-auto mb-4 relative">
                      <svg className="w-20 h-20 transform -rotate-90" viewBox="0 0 36 36">
                        <path
                          d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831"
                          fill="none"
                          stroke="#e5e7eb"
                          strokeWidth="2"
                        />
                        <path
                          d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831"
                          fill="none"
                          stroke="rgb(245, 158, 11)"
                          strokeWidth="2"
                          strokeDasharray={`${performanceMetrics.availability}, 100`}
                          className="animate-pulse"
                        />
                      </svg>
                      <div className="absolute inset-0 flex items-center justify-center">
                        <span className="text-lg font-bold text-accent">{performanceMetrics.availability}%</span>
                      </div>
                    </div>
                    <CardTitle className="text-lg">Availability</CardTitle>
                    <CardDescription>System uptime</CardDescription>
                  </div>
                </CardHeader>
              </Card>

              <Card className="text-center hover:shadow-xl transition-all duration-300 transform hover:-translate-y-2">
                <CardHeader>
                  <div className="relative">
                    <div className="w-20 h-20 mx-auto mb-4 relative">
                      <svg className="w-20 h-20 transform -rotate-90" viewBox="0 0 36 36">
                        <path
                          d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831"
                          fill="none"
                          stroke="#e5e7eb"
                          strokeWidth="2"
                        />
                        <path
                          d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831"
                          fill="none"
                          stroke="rgb(239, 68, 68)"
                          strokeWidth="2"
                          strokeDasharray={`${performanceMetrics.scalability}, 100`}
                          className="animate-pulse"
                        />
                      </svg>
                      <div className="absolute inset-0 flex items-center justify-center">
                        <span className="text-lg font-bold text-chart-1">{performanceMetrics.scalability}%</span>
                      </div>
                    </div>
                    <CardTitle className="text-lg">Scalability</CardTitle>
                    <CardDescription>Load capacity</CardDescription>
                  </div>
                </CardHeader>
              </Card>
            </div>

            <div
              id="architecture-section"
              className="bg-gradient-to-br from-primary/10 to-secondary/10 rounded-2xl p-8 border border-border"
            >
              <h3 className="text-2xl font-serif font-bold text-foreground mb-8 text-center">
                System Architecture Performance
              </h3>
              <div className="space-y-6">
                {architectureData.map((item, index) => (
                  <div key={item.name} className="space-y-2" style={{ animationDelay: `${index * 200}ms` }}>
                    <div className="flex justify-between items-center">
                      <span className="font-semibold text-foreground">{item.name}</span>
                      <span className="text-sm text-muted-foreground">{item.value}%</span>
                    </div>
                    <div className="w-full bg-gray-200 rounded-full h-3 overflow-hidden">
                      <div
                        className={`h-full ${item.color} rounded-full transition-all duration-1000 ease-out animate-pulse`}
                        style={{ width: `${item.value}%` }}
                      ></div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      <section id="tech-section" className="py-20 bg-card">
        <div className="container mx-auto px-4">
          <div className="max-w-6xl mx-auto">
            <div className="text-center mb-16">
              <h2 className="text-4xl font-serif font-black text-foreground mb-6 bg-gradient-to-r from-primary to-secondary bg-clip-text text-transparent">
                Technology Stack & Architecture
              </h2>
              <p className="text-xl text-muted-foreground max-w-4xl mx-auto leading-relaxed">
                Built with modern, scalable technologies to ensure performance, security, and maintainability
              </p>
            </div>

            <div className="grid lg:grid-cols-2 gap-12 mb-16">
              <div>
                <h3 className="text-2xl font-serif font-bold text-foreground mb-8">Frontend Technologies</h3>
                <div className="space-y-6">
                  <div className="transform hover:scale-105 transition-all duration-300">
                    <div className="flex justify-between items-center mb-2">
                      <span className="font-semibold text-foreground">React.js</span>
                      <span className="text-sm text-muted-foreground">{techProgress.react}%</span>
                    </div>
                    <Progress value={techProgress.react} className="h-3 animate-pulse" />
                    <p className="text-sm text-muted-foreground mt-1">Component-based UI development</p>
                  </div>
                  <div className="transform hover:scale-105 transition-all duration-300">
                    <div className="flex justify-between items-center mb-2">
                      <span className="font-semibold text-foreground">Next.js</span>
                      <span className="text-sm text-muted-foreground">{techProgress.nextjs}%</span>
                    </div>
                    <Progress value={techProgress.nextjs} className="h-3 animate-pulse" />
                    <p className="text-sm text-muted-foreground mt-1">Full-stack React framework</p>
                  </div>
                  <div className="transform hover:scale-105 transition-all duration-300">
                    <div className="flex justify-between items-center mb-2">
                      <span className="font-semibold text-foreground">TypeScript</span>
                      <span className="text-sm text-muted-foreground">{techProgress.typescript}%</span>
                    </div>
                    <Progress value={techProgress.typescript} className="h-3 animate-pulse" />
                    <p className="text-sm text-muted-foreground mt-1">Type-safe development</p>
                  </div>
                  <div className="transform hover:scale-105 transition-all duration-300">
                    <div className="flex justify-between items-center mb-2">
                      <span className="font-semibold text-foreground">Tailwind CSS</span>
                      <span className="text-sm text-muted-foreground">{techProgress.tailwind}%</span>
                    </div>
                    <Progress value={techProgress.tailwind} className="h-3 animate-pulse" />
                    <p className="text-sm text-muted-foreground mt-1">Utility-first CSS framework</p>
                  </div>
                </div>
              </div>
              <div>
                <h3 className="text-2xl font-serif font-bold text-foreground mb-8">Backend & Infrastructure</h3>
                <div className="space-y-6">
                  <div className="transform hover:scale-105 transition-all duration-300">
                    <div className="flex justify-between items-center mb-2">
                      <span className="font-semibold text-foreground">Node.js</span>
                      <span className="text-sm text-muted-foreground">{techProgress.nodejs}%</span>
                    </div>
                    <Progress value={techProgress.nodejs} className="h-3 animate-pulse" />
                    <p className="text-sm text-muted-foreground mt-1">Server-side JavaScript runtime</p>
                  </div>
                  <div className="bg-gradient-to-r from-primary/10 to-secondary/10 rounded-lg p-4 border border-border transform hover:scale-105 transition-all duration-300">
                    <h4 className="font-semibold text-foreground mb-3">Additional Technologies</h4>
                    <ul className="space-y-2 text-sm text-muted-foreground">
                      <li className="animate-fade-in">• SQL Database for data persistence</li>
                      <li className="animate-fade-in" style={{ animationDelay: "100ms" }}>
                        • RESTful API architecture
                      </li>
                      <li className="animate-fade-in" style={{ animationDelay: "200ms" }}>
                        • Real-time WebSocket connections
                      </li>
                      <li className="animate-fade-in" style={{ animationDelay: "300ms" }}>
                        • JWT-based authentication
                      </li>
                      <li className="animate-fade-in" style={{ animationDelay: "400ms" }}>
                        • Responsive design principles
                      </li>
                      <li className="animate-fade-in" style={{ animationDelay: "500ms" }}>
                        • Progressive Web App features
                      </li>
                    </ul>
                  </div>
                </div>
              </div>
            </div>

            <div className="bg-gradient-to-br from-accent/10 to-primary/10 rounded-2xl p-8 border border-border">
              <h3 className="text-2xl font-serif font-bold text-foreground mb-6 text-center">System Architecture</h3>
              <div className="grid md:grid-cols-3 gap-8">
                <div className="text-center">
                  <div className="w-16 h-16 bg-primary rounded-full flex items-center justify-center mx-auto mb-4">
                    <svg className="w-8 h-8 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={2}
                        d="M9.75 17L9 20l-1 1h8l-1-1-.75-3M3 13h18M5 17h14a2 2 0 002-2V5a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z"
                      />
                    </svg>
                  </div>
                  <h4 className="font-semibold text-foreground mb-2">Frontend Layer</h4>
                  <p className="text-sm text-muted-foreground">React-based user interfaces with responsive design</p>
                </div>
                <div className="text-center">
                  <div className="w-16 h-16 bg-secondary rounded-full flex items-center justify-center mx-auto mb-4">
                    <svg className="w-8 h-8 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={2}
                        d="M5 12h14M5 12a2 2 0 01-2-2V6a2 2 0 012-2h14a2 2 0 012 2v4a2 2 0 01-2 2M5 12a2 2 0 00-2 2v4a2 2 0 002 2h14a2 2 0 002-2v-4a2 2 0 00-2-2m-2 4h.01M17 16h.01"
                      />
                    </svg>
                  </div>
                  <h4 className="font-semibold text-foreground mb-2">API Layer</h4>
                  <p className="text-sm text-muted-foreground">RESTful APIs with authentication and authorization</p>
                </div>
                <div className="text-center">
                  <div className="w-16 h-16 bg-accent rounded-full flex items-center justify-center mx-auto mb-4">
                    <svg className="w-8 h-8 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={2}
                        d="M4 7v10c0 2.21 3.582 4 8 4s8-1.79 8-4V7M4 7c0 2.21 3.582 4 8 4s8-1.79 8-4M4 7c0-2.21 3.582-4 8-4s8 1.79 8 4"
                      />
                    </svg>
                  </div>
                  <h4 className="font-semibold text-foreground mb-2">Data Layer</h4>
                  <p className="text-sm text-muted-foreground">Secure database with optimized queries and indexing</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="py-20 bg-gradient-to-r from-background to-card">
        <div className="container mx-auto px-4">
          <div className="max-w-6xl mx-auto">
            <div className="text-center mb-16">
              <h2 className="text-4xl font-serif font-black text-foreground mb-6 bg-gradient-to-r from-primary to-secondary bg-clip-text text-transparent">
                Development Timeline & Milestones
              </h2>
              <p className="text-xl text-muted-foreground max-w-4xl mx-auto leading-relaxed">
                A comprehensive 8-month development journey from concept to deployment
              </p>
            </div>

            <div className="relative">
              <div className="absolute left-1/2 transform -translate-x-1/2 w-1 h-full bg-gradient-to-b from-primary to-secondary"></div>

              <div className="space-y-12">
                <div className="flex items-center">
                  <div className="flex-1 pr-8 text-right">
                    <div className="bg-card border border-border rounded-lg p-6 shadow-lg">
                      <h3 className="text-xl font-serif font-bold text-foreground mb-2">
                        Phase 1: Research & Planning
                      </h3>
                      <p className="text-muted-foreground mb-3">August - September 2025</p>
                      <ul className="text-sm text-muted-foreground space-y-1">
                        <li>• Market research and problem identification</li>
                        <li>• Technology stack selection</li>
                        <li>• System architecture design</li>
                        <li>• Database schema planning</li>
                      </ul>
                    </div>
                  </div>
                  <div className="w-4 h-4 bg-primary rounded-full border-4 border-background z-10"></div>
                  <div className="flex-1 pl-8"></div>
                </div>

                <div className="flex items-center">
                  <div className="flex-1 pr-8"></div>
                  <div className="w-4 h-4 bg-secondary rounded-full border-4 border-background z-10"></div>
                  <div className="flex-1 pl-8">
                    <div className="bg-card border border-border rounded-lg p-6 shadow-lg">
                      <h3 className="text-xl font-serif font-bold text-foreground mb-2">Phase 2: Core Development</h3>
                      <p className="text-muted-foreground mb-3">September - October 2025</p>
                      <ul className="text-sm text-muted-foreground space-y-1">
                        <li>• Authentication system implementation</li>
                        <li>• Hospital admin dashboard development</li>
                        <li>• OPD queue management system</li>
                        <li>• Basic patient portal creation</li>
                      </ul>
                    </div>
                  </div>
                </div>

                <div className="flex items-center">
                  <div className="flex-1 pr-8 text-right">
                    <div className="bg-card border border-border rounded-lg p-6 shadow-lg">
                      <h3 className="text-xl font-serif font-bold text-foreground mb-2">Phase 3: Advanced Features</h3>
                      <p className="text-muted-foreground mb-3">October - November 2025</p>
                      <ul className="text-sm text-muted-foreground space-y-1">
                        <li>• Emergency management system</li>
                        <li>• Laboratory and pharmacy modules</li>
                        <li>• City dashboard with analytics</li>
                        <li>• Real-time notifications</li>
                      </ul>
                    </div>
                  </div>
                  <div className="w-4 h-4 bg-accent rounded-full border-4 border-background z-10"></div>
                  <div className="flex-1 pl-8"></div>
                </div>

                <div className="flex items-center">
                  <div className="flex-1 pr-8"></div>
                  <div className="w-4 h-4 bg-chart-1 rounded-full border-4 border-background z-10"></div>
                  <div className="flex-1 pl-8">
                    <div className="bg-card border border-border rounded-lg p-6 shadow-lg">
                      <h3 className="text-xl font-serif font-bold text-foreground mb-2">
                        Phase 4: Testing & Optimization
                      </h3>
                      <p className="text-muted-foreground mb-3">November - December 2025</p>
                      <ul className="text-sm text-muted-foreground space-y-1">
                        <li>• Comprehensive system testing</li>
                        <li>• Performance optimization</li>
                        <li>• Security auditing</li>
                        <li>• User experience refinement</li>
                      </ul>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Project Team Section */}
      <section id="about" className="py-20 bg-card">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-serif font-black text-foreground mb-6 bg-gradient-to-r from-primary to-secondary bg-clip-text text-transparent">
              Project Team & Contributors
            </h2>
            <p className="text-xl text-muted-foreground max-w-3xl mx-auto leading-relaxed">
              Meet the dedicated team of BTech Computer Science & Engineering students who brought this vision to life
              through months of collaborative development and innovation.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-12 max-w-5xl mx-auto px-4 mb-16">

            <Card className="text-center hover:shadow-2xl transition-all duration-300 transform hover:-translate-y-2 group">
              <CardHeader className="pb-4">
                <div className="relative">
                  <div className="w-24 h-24 bg-gradient-to-br from-primary to-primary/70 rounded-full flex items-center justify-center mx-auto mb-4 group-hover:scale-110 transition-transform duration-300">
                    <span className="text-2xl font-bold text-white">DS</span>
                  </div>
                  <Badge className="absolute -bottom-2 left-1/2 transform -translate-x-1/2 bg-primary/20 text-primary">
                    Frontend Developer
                  </Badge>
                </div>
                <CardTitle className="text-lg font-serif mt-4">Dwip Sahajee</CardTitle>
                <CardDescription className="mb-3">BTech CSE</CardDescription>
                <div className="text-xs text-muted-foreground space-y-1">
                  <p>• Project architecture & planning</p>
                  <p>• Frontend development lead</p>
                  <p>• System integration</p>
                </div>
              </CardHeader>
            </Card>

            <Card className="text-center hover:shadow-2xl transition-all duration-300 transform hover:-translate-y-2 group">
              <CardHeader className="pb-4">
                <div className="relative">
                  <div className="w-24 h-24 bg-gradient-to-br from-secondary to-secondary/70 rounded-full flex items-center justify-center mx-auto mb-4 group-hover:scale-110 transition-transform duration-300">
                    <span className="text-2xl font-bold text-white">AK</span>
                  </div>
                  <Badge className="absolute -bottom-2 left-1/2 transform -translate-x-1/2 bg-secondary/20 text-secondary">
                    UI/UX Designer
                  </Badge>
                </div>
                <CardTitle className="text-lg font-serif mt-4">Ankit Kumar</CardTitle>
                <CardDescription className="mb-3">BTech CSE</CardDescription>
                <div className="text-xs text-muted-foreground space-y-1">
                  <p>• User interface design</p>
                  <p>• User experience optimization</p>
                  <p>• Visual design systems</p>
                </div>
              </CardHeader>
            </Card>

            <Card className="text-center hover:shadow-2xl transition-all duration-300 transform hover:-translate-y-2 group">
              <CardHeader className="pb-4">
                <div className="relative">
                  <div className="w-24 h-24 bg-gradient-to-br from-accent to-accent/70 rounded-full flex items-center justify-center mx-auto mb-4 group-hover:scale-110 transition-transform duration-300">
                    <span className="text-2xl font-bold text-white">AP</span>
                  </div>
                  <Badge className="absolute -bottom-2 left-1/2 transform -translate-x-1/2 bg-accent/20 text-accent">
                    Backend Developer
                  </Badge>
                </div>
                <CardTitle className="text-lg font-serif mt-4">Amandeep Paul</CardTitle>
                <CardDescription className="mb-3">BTech CSE</CardDescription>
                <div className="text-xs text-muted-foreground space-y-1">
                  <p>• Authentication systems</p>
                  <p>• API development</p>
                  <p>• Database design & optimization</p>
                </div>
              </CardHeader>
            </Card>

            
          </div>

          <div className="grid lg:grid-cols-2 gap-12 max-w-6xl mx-auto">
            <div className="bg-gradient-to-br from-primary/10 to-secondary/10 border border-border rounded-xl p-8 shadow-lg">
              <h3 className="text-2xl font-serif font-bold text-foreground mb-6 bg-gradient-to-r from-primary to-secondary bg-clip-text text-transparent">
                Academic Institution
              </h3>
              <div className="space-y-4">
                <div>
                  <h4 className="font-semibold text-foreground mb-2">Assam Downtown University</h4>
                  <p className="text-muted-foreground">Department of Computer Science & Engineering</p>
                </div>
                <div>
                  <h4 className="font-semibold text-foreground mb-2">Program Details</h4>
                  <p className="text-muted-foreground">
                    Bachelor of Technology (BTech) in Computer Science & Engineering
                  </p>
                  <p className="text-muted-foreground">Final Year Project (2024-25)</p>
                </div>
                <div>
                  <h4 className="font-semibold text-foreground mb-2">Project Duration</h4>
                  <p className="text-muted-foreground">5 months (August 2025 - December 2025)</p>
                </div>
              </div>
            </div>
            <div className="bg-gradient-to-br from-accent/10 to-chart-1/10 border border-border rounded-xl p-8 shadow-lg">
              <h3 className="text-2xl font-serif font-bold text-foreground mb-6 bg-gradient-to-r from-accent to-chart-1 bg-clip-text text-transparent">
                Project Achievements
              </h3>
              <div className="space-y-4">
                <div className="flex items-start gap-3">
                  <div className="w-2 h-2 bg-accent rounded-full mt-2 flex-shrink-0"></div>
                  <span className="text-muted-foreground">Comprehensive healthcare management solution</span>
                </div>
                <div className="flex items-start gap-3">
                  <div className="w-2 h-2 bg-accent rounded-full mt-2 flex-shrink-0"></div>
                  <span className="text-muted-foreground">Multi-role authentication and authorization</span>
                </div>
                <div className="flex items-start gap-3">
                  <div className="w-2 h-2 bg-accent rounded-full mt-2 flex-shrink-0"></div>
                  <span className="text-muted-foreground">Real-time data processing and analytics</span>
                </div>
                <div className="flex items-start gap-3">
                  <div className="w-2 h-2 bg-accent rounded-full mt-2 flex-shrink-0"></div>
                  <span className="text-muted-foreground">Responsive design for all device types</span>
                </div>
                <div className="flex items-start gap-3">
                  <div className="w-2 h-2 bg-accent rounded-full mt-2 flex-shrink-0"></div>
                  <span className="text-muted-foreground">Scalable architecture for future expansion</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="py-20 bg-gradient-to-br from-primary/5 to-secondary/5 border-t border-border">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto text-center">
            <div className="mb-12">
              <h2 className="text-4xl font-serif font-black text-foreground mb-6 bg-gradient-to-r from-primary to-secondary bg-clip-text text-transparent">
                Launch Smart Hospital Platform
              </h2>
              <p className="text-xl text-muted-foreground leading-relaxed">
                Ready to experience the future of healthcare management? Choose your access point to explore the
                comprehensive hospital management ecosystem.
              </p>
            </div>

            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 mb-12">
              <Card className="hover:shadow-xl transition-all duration-300 transform hover:-translate-y-2 group">
                <CardHeader className="text-center pb-4">
                  <div className="w-16 h-16 bg-gradient-to-br from-primary to-primary/70 rounded-full flex items-center justify-center mx-auto mb-4 group-hover:scale-110 transition-transform duration-300">
                    <svg className="w-8 h-8 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={2}
                        d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4"
                      />
                    </svg>
                  </div>
                  <CardTitle className="text-lg font-serif">Hospital Administration</CardTitle>
                  <CardDescription className="text-sm">
                    Complete hospital management with staff oversight, resource allocation, and operational analytics
                  </CardDescription>
                </CardHeader>
                <CardContent className="pt-0">
                  <Link href="/hospital-admin">
                    <Button className="w-full bg-primary hover:bg-primary/90 text-primary-foreground transform hover:scale-105 transition-all duration-300">
                      Access Admin Portal
                    </Button>
                  </Link>
                </CardContent>
              </Card>

              <Card className="hover:shadow-xl transition-all duration-300 transform hover:-translate-y-2 group">
                <CardHeader className="text-center pb-4">
                  <div className="w-16 h-16 bg-gradient-to-br from-secondary to-secondary/70 rounded-full flex items-center justify-center mx-auto mb-4 group-hover:scale-110 transition-transform duration-300">
                    <svg className="w-8 h-8 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={2}
                        d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z"
                      />
                    </svg>
                  </div>
                  <CardTitle className="text-lg font-serif">Patient Portal</CardTitle>
                  <CardDescription className="text-sm">
                    Personal health dashboard with appointment booking, medical records, and treatment tracking
                  </CardDescription>
                </CardHeader>
                <CardContent className="pt-0">
                  <Link href="/patient-portal">
                    <Button className="w-full bg-secondary hover:bg-secondary/90 text-secondary-foreground transform hover:scale-105 transition-all duration-300">
                      Access Patient Portal
                    </Button>
                  </Link>
                </CardContent>
              </Card>

              <Card className="hover:shadow-xl transition-all duration-300 transform hover:-translate-y-2 group">
                <CardHeader className="text-center pb-4">
                  <div className="w-16 h-16 bg-gradient-to-br from-accent to-accent/70 rounded-full flex items-center justify-center mx-auto mb-4 group-hover:scale-110 transition-transform duration-300">
                    <svg className="w-8 h-8 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={2}
                        d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z"
                      />
                    </svg>
                  </div>
                  <CardTitle className="text-lg font-serif">Medical Staff</CardTitle>
                  <CardDescription className="text-sm">
                    Clinical workflow management with patient records, treatment plans, and medical documentation
                  </CardDescription>
                </CardHeader>
                <CardContent className="pt-0">
                  <Link href="/medical-staff">
                    <Button className="w-full bg-accent hover:bg-accent/90 text-accent-foreground transform hover:scale-105 transition-all duration-300">
                      Access Staff Portal
                    </Button>
                  </Link>
                </CardContent>
              </Card>
            </div>

            <div className="grid md:grid-cols-2 gap-8 mb-12">
              <Card className="hover:shadow-xl transition-all duration-300 transform hover:-translate-y-2 group">
                <CardHeader className="text-center pb-4">
                  <div className="w-16 h-16 bg-gradient-to-br from-chart-1 to-chart-1/70 rounded-full flex items-center justify-center mx-auto mb-4 group-hover:scale-110 transition-transform duration-300">
                    <svg className="w-8 h-8 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={2}
                        d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z"
                      />
                    </svg>
                  </div>
                  <CardTitle className="text-lg font-serif">City Health Dashboard</CardTitle>
                  <CardDescription className="text-sm">
                    Comprehensive city-wide health analytics, hospital network monitoring, and public health insights
                  </CardDescription>
                </CardHeader>
                <CardContent className="pt-0">
                  <Link href="/city-dashboard">
                    <Button className="w-full bg-slate-700 hover:bg-slate-800 text-white transform hover:scale-105 transition-all duration-300">
                      View City Analytics
                    </Button>
                  </Link>
                </CardContent>
              </Card>

              <Card className="hover:shadow-xl transition-all duration-300 transform hover:-translate-y-2 group">
                <CardHeader className="text-center pb-4">
                  <div className="w-16 h-16 bg-gradient-to-br from-chart-4 to-chart-4/70 rounded-full flex items-center justify-center mx-auto mb-4 group-hover:scale-110 transition-transform duration-300">
                    <svg className="w-8 h-8 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={2}
                        d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z"
                      />
                    </svg>
                  </div>
                  <CardTitle className="text-lg font-serif">General Dashboard</CardTitle>
                  <CardDescription className="text-sm">
                    Role-based access portal with authentication and personalized dashboard selection
                  </CardDescription>
                </CardHeader>
                <CardContent className="pt-0">
                  <Link href="/dashboard">
                    <Button className="w-full bg-slate-700 hover:bg-slate-800 text-white transform hover:scale-105 transition-all duration-300">
                      Choose Your Role
                    </Button>
                  </Link>
                </CardContent>
              </Card>
            </div>

            <div className="bg-gradient-to-r from-primary/10 to-secondary/10 rounded-2xl p-8 border border-border">
              <h3 className="text-2xl font-serif font-bold text-foreground mb-4">
                Experience the Future of Healthcare Management
              </h3>
              <p className="text-muted-foreground mb-6 leading-relaxed">
                Our Smart Hospital Platform represents the culmination of months of research, development, and
                innovation. Each portal is designed with specific user needs in mind, providing intuitive interfaces and
                powerful functionality to streamline healthcare operations and improve patient outcomes.
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <Link href="/dashboard">
                  <Button
                    size="lg"
                    className="bg-primary hover:bg-primary/90 text-primary-foreground px-8 py-3 text-lg font-semibold transform hover:scale-105 transition-all duration-300"
                  >
                    Start Exploring Now
                  </Button>
                </Link>
                <Link href="#about">
                  <Button
                    variant="outline"
                    size="lg"
                    className="px-8 py-3 text-lg transform hover:scale-105 transition-all duration-300 bg-transparent"
                  >
                    Learn More About Us
                  </Button>
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      <footer className="bg-slate-50 border-t border-border mt-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {/* University Information */}
            <div className="space-y-4">
              <h3 className="text-lg font-serif font-bold text-foreground">Academic Institution</h3>
              <div className="space-y-2 text-sm text-muted-foreground">
                <p className="font-medium">Assam Downtown University</p>
                <p>Department of Computer Science & Engineering</p>
                <p>Final Year Project 2024-25</p>
                <p>Bachelor of Technology (B.Tech)</p>
              </div>
            </div>

            {/* Project Information */}
            <div className="space-y-4">
              <h3 className="text-lg font-serif font-bold text-foreground">Project Details</h3>
              <div className="space-y-2 text-sm text-muted-foreground">
                <p className="font-medium">Smart Hospital Platform</p>
                <p>Healthcare Management System</p>
                <p>Multi-Portal Architecture</p>
                <p>Real-time Analytics & Monitoring</p>
              </div>
            </div>

            {/* Development Team */}
            <div className="space-y-4">
              <h3 className="text-lg font-serif font-bold text-foreground">Development Team</h3>
              <div className="space-y-2 text-sm text-muted-foreground">
                <div>
                  <p className="font-medium">Dwip Sahajee</p>
                  <p>Lead Developer & Project Architect</p>
                </div>
                <div>
                  <p className="font-medium">Ankit Kumar</p>
                  <p>UI/UX Designer & Frontend Developer</p>
                </div>
                <div>
                  <p className="font-medium">Amandeep Paul</p>
                  <p>Backend Specialist & Database Engineer</p>
                </div>
                
              </div>
            </div>

            {/* Quick Links */}
            <div className="space-y-4">
              <h3 className="text-lg font-serif font-bold text-foreground">Platform Access</h3>
              <div className="space-y-2">
                <Link
                  href="/dashboard"
                  className="block text-sm text-muted-foreground hover:text-primary transition-colors"
                >
                  Dashboard Selection
                </Link>
                <Link
                  href="/hospital-admin"
                  className="block text-sm text-muted-foreground hover:text-primary transition-colors"
                >
                  Hospital Administration
                </Link>
                <Link
                  href="/patient-portal"
                  className="block text-sm text-muted-foreground hover:text-primary transition-colors"
                >
                  Patient Portal
                </Link>
                <Link
                  href="/medical-staff"
                  className="block text-sm text-muted-foreground hover:text-primary transition-colors"
                 >
                  City Health Dashboard
                </Link>
              </div>
            </div>
          </div>

          {/* Bottom Footer */}
          <div className="border-t border-border mt-12 pt-8">
            <div className="flex flex-col md:flex-row justify-between items-center space-y-4 md:space-y-0">
              <div className="text-sm text-muted-foreground">
                <p>© 2024-25 Smart Hospital Platform. Academic Project by Dwip Sahajee, Ankit Kumar, Amandeep Paul </p>
                <p className="mt-1">
                  Developed as part of Final Year Project at Assam Downtown University, Department of CSE.
                </p>
              </div>
              <div className="flex items-center space-x-4 text-sm text-muted-foreground">
                <span className="px-3 py-1 bg-primary/10 text-primary rounded-full font-medium">
                  Final Year Project 2024-25
                </span>
                <span className="px-3 py-1 bg-secondary/10 text-secondary rounded-full font-medium">B.Tech CSE</span>
              </div>
            </div>
          </div>
        </div>
      </footer>
    </div>
  )
}
