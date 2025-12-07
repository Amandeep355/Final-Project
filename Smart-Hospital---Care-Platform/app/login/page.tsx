import { LoginForm } from "@/components/auth/login-form"

export default function LoginPage() {
  return (
    <div className="min-h-screen bg-background flex items-center justify-center p-4">
      <div className="w-full max-w-md">
        <div className="text-center mb-8">
          <div className="w-16 h-16 bg-primary rounded-lg flex items-center justify-center mx-auto mb-4">
            <span className="text-primary-foreground font-bold text-2xl">H+</span>
          </div>
          <h1 className="text-3xl font-serif font-black text-foreground">Smart Hospital Platform</h1>
          <p className="text-muted-foreground mt-2">Secure access to your healthcare dashboard</p>
        </div>

        <LoginForm />
      </div>
    </div>
  )
}
