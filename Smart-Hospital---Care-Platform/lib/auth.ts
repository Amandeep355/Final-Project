export interface User {
  id: string
  email: string
  role: "hospital_admin" | "doctor" | "nurse" | "patient" | "city_authority"
  firstName: string
  lastName: string
  phone?: string
  hospitalId?: string
  hospitalName?: string
}

export interface AuthState {
  user: User | null
  isAuthenticated: boolean
  isLoading: boolean
}

// Mock users for authentication (in real app, this would come from database)
const mockAuthUsers: Array<User & { password: string }> = [
  {
    id: "1",
    email: "admin@citygeneral.com",
    password: "admin123",
    role: "hospital_admin",
    firstName: "John",
    lastName: "Administrator",
    phone: "+1-555-1001",
    hospitalId: "h1",
    hospitalName: "City General Hospital",
  },
  {
    id: "2",
    email: "dr.johnson@citygeneral.com",
    password: "doctor123",
    role: "doctor",
    firstName: "Sarah",
    lastName: "Johnson",
    phone: "+1-555-2001",
    hospitalId: "h1",
    hospitalName: "City General Hospital",
  },
  {
    id: "3",
    email: "nurse.smith@citygeneral.com",
    password: "nurse123",
    role: "nurse",
    firstName: "Emily",
    lastName: "Smith",
    phone: "+1-555-2101",
    hospitalId: "h1",
    hospitalName: "City General Hospital",
  },
  {
    id: "4",
    email: "john.patient@email.com",
    password: "patient123",
    role: "patient",
    firstName: "John",
    lastName: "Smith",
    phone: "+1-555-3001",
  },
  {
    id: "5",
    email: "authority@metrocity.gov",
    password: "city123",
    role: "city_authority",
    firstName: "David",
    lastName: "Authority",
    phone: "+1-555-4001",
  },
]

export class AuthService {
  private static instance: AuthService
  private currentUser: User | null = null

  private constructor() {
    // Check for existing session on initialization
    if (typeof window !== "undefined") {
      const savedUser = localStorage.getItem("hospital_auth_user")
      if (savedUser) {
        try {
          this.currentUser = JSON.parse(savedUser)
        } catch (error) {
          console.error("Error parsing saved user:", error)
          localStorage.removeItem("hospital_auth_user")
        }
      }
    }
  }

  static getInstance(): AuthService {
    if (!AuthService.instance) {
      AuthService.instance = new AuthService()
    }
    return AuthService.instance
  }

  async login(email: string, password: string): Promise<{ success: boolean; user?: User; error?: string }> {
    // Simulate API delay
    await new Promise((resolve) => setTimeout(resolve, 1000))

    const user = mockAuthUsers.find((u) => u.email === email && u.password === password)

    if (!user) {
      return { success: false, error: "Invalid email or password" }
    }

    const { password: _, ...userWithoutPassword } = user
    this.currentUser = userWithoutPassword

    // Save to localStorage (in real app, this would be handled by secure tokens)
    if (typeof window !== "undefined") {
      localStorage.setItem("hospital_auth_user", JSON.stringify(userWithoutPassword))
    }

    return { success: true, user: userWithoutPassword }
  }

  async logout(): Promise<void> {
    this.currentUser = null
    if (typeof window !== "undefined") {
      localStorage.removeItem("hospital_auth_user")
    }
  }

  getCurrentUser(): User | null {
    return this.currentUser
  }

  isAuthenticated(): boolean {
    return this.currentUser !== null
  }

  hasRole(role: User["role"]): boolean {
    return this.currentUser?.role === role
  }

  hasAnyRole(roles: User["role"][]): boolean {
    return this.currentUser ? roles.includes(this.currentUser.role) : false
  }

  // Get dashboard route based on user role
  getDashboardRoute(): string {
    if (!this.currentUser) return "/login"

    switch (this.currentUser.role) {
      case "hospital_admin":
        return "/hospital-admin"
      case "doctor":
      case "nurse":
        return "/medical-staff"
      case "patient":
        return "/patient-portal"
      case "city_authority":
        return "/city-dashboard"
      default:
        return "/login"
    }
  }
}

export const authService = AuthService.getInstance()

// export interface User {
//   id: string
//   email: string
//   role: "hospital_admin" | "doctor" | "nurse" | "patient" | "city_authority"
//   firstName: string
//   lastName: string
//   phone?: string
//   hospitalId?: string
//   hospitalName?: string
// }

// export interface AuthState {
//   user: User | null
//   isAuthenticated: boolean
//   isLoading: boolean
// }

// // Mock users for authentication (in real app, this would come from database)
// const mockAuthUsers: Array<User & { password: string }> = [
//   /*
//   {
//     id: "1",
//     email: "admin@citygeneral.com",
//     password: "admin123",
//     role: "hospital_admin",
//     firstName: "John",
//     lastName: "Administrator",
//     phone: "+1-555-1001",
//     hospitalId: "h1",
//     hospitalName: "City General Hospital",
//   },
//   {
//     id: "2",
//     email: "dr.johnson@citygeneral.com",
//     password: "doctor123",
//     role: "doctor",
//     firstName: "Sarah",
//     lastName: "Johnson",
//     phone: "+1-555-2001",
//     hospitalId: "h1",
//     hospitalName: "City General Hospital",
//   },
//   {
//     id: "3",
//     email: "nurse.smith@citygeneral.com",
//     password: "nurse123",
//     role: "nurse",
//     firstName: "Emily",
//     lastName: "Smith",
//     phone: "+1-555-2101",
//     hospitalId: "h1",
//     hospitalName: "City General Hospital",
//   },
//   {
//     id: "4",
//     email: "john.patient@email.com",
//     password: "patient123",
//     role: "patient",
//     firstName: "John",
//     lastName: "Smith",
//     phone: "+1-555-3001",
//   },
//   {
//     id: "5",
//     email: "authority@metrocity.gov",
//     password: "city123",
//     role: "city_authority",
//     firstName: "David",
//     lastName: "Authority",
//     phone: "+1-555-4001",
//   },
//   */
// ]

// export class AuthService {
//   private static instance: AuthService
//   private currentUser: User | null = null

//   private constructor() {
//     if (typeof window !== "undefined") {
//       const savedUser = localStorage.getItem("hospital_auth_user")
//       if (savedUser) {
//         try {
//           this.currentUser = JSON.parse(savedUser)
//         } catch (error) {
//           console.error("Error parsing saved user:", error)
//           localStorage.removeItem("hospital_auth_user")
//         }
//       }
//     }
//   }

//   static getInstance(): AuthService {
//     if (!AuthService.instance) {
//       AuthService.instance = new AuthService()
//     }
//     return AuthService.instance
//   }

//   async login(email: string, password: string): Promise<{ success: boolean; user?: User; error?: string }> {
//     await new Promise((resolve) => setTimeout(resolve, 1000))

//     const user = mockAuthUsers.find((u) => u.email === email && u.password === password)

//     if (!user) {
//       return { success: false, error: "Invalid email or password" }
//     }

//     const { password: _, ...userWithoutPassword } = user
//     this.currentUser = userWithoutPassword

//     if (typeof window !== "undefined") {
//       localStorage.setItem("hospital_auth_user", JSON.stringify(userWithoutPassword))
//     }

//     return { success: true, user: userWithoutPassword }
//   }

//   async logout(): Promise<void> {
//     this.currentUser = null
//     if (typeof window !== "undefined") {
//       localStorage.removeItem("hospital_auth_user")
//     }
//   }

//   getCurrentUser(): User | null {
//     return this.currentUser
//   }

//   isAuthenticated(): boolean {
//     return this.currentUser !== null
//   }

//   hasRole(role: User["role"]): boolean {
//     return this.currentUser?.role === role
//   }

//   hasAnyRole(roles: User["role"][]): boolean {
//     return this.currentUser ? roles.includes(this.currentUser.role) : false
//   }

//   getDashboardRoute(): string {
//     if (!this.currentUser) return "/login"

//     switch (this.currentUser.role) {
//       case "hospital_admin":
//         return "/hospital-admin"
//       case "doctor":
//       case "nurse":
//         return "/medical-staff"
//       case "patient":
//         return "/patient-portal"
//       case "city_authority":
//         return "/city-dashboard"
//       default:
//         return "/login"
//     }
//   }
// }

// export const authService = AuthService.getInstance()
