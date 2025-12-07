// // Mock data for the Smart Hospital Platform
// export interface Hospital {
//   id: string
//   name: string
//   address: string
//   phone: string
//   totalBeds: number
//   availableBeds: number
//   icuBeds: number
//   availableIcuBeds: number
//   emergencyBeds: number
//   availableEmergencyBeds: number
//   currentOpdLoad: number
//   maxOpdCapacity: number
// }

// export interface Patient {
//   id: string
//   name: string
//   age: number
//   gender: "Male" | "Female" | "Other"
//   phone: string
//   email: string
//   emergencyContact: string
//   admissionDate?: string
//   dischargeDate?: string
//   status: "Waiting" | "In Treatment" | "Admitted" | "Discharged"
//   queuePosition?: number
//   assignedDoctor?: string
//   bedNumber?: string
//   department: string
// }

// export interface Doctor {
//   id: string
//   name: string
//   specialization: string
//   department: string
//   phone: string
//   email: string
//   availableSlots: string[]
//   currentPatients: number
//   maxPatients: number
// }

// export interface InventoryItem {
//   id: string
//   name: string
//   category: "Medicine" | "Equipment" | "Supplies"
//   currentStock: number
//   minStock: number
//   maxStock: number
//   unit: string
//   expiryDate?: string
//   supplier: string
//   lastRestocked: string
// }

// export interface Appointment {
//   id: string
//   patientId: string
//   doctorId: string
//   date: string
//   time: string
//   status: "Scheduled" | "In Progress" | "Completed" | "Cancelled"
//   department: string
//   type: "Consultation" | "Follow-up" | "Emergency"
// }

// // Mock data
// export const mockHospitals: Hospital[] = [
//   {
//     id: "h1",
//     name: "City General Hospital",
//     address: "123 Main St, Downtown",
//     phone: "+1-555-0101",
//     totalBeds: 200,
//     availableBeds: 45,
//     icuBeds: 20,
//     availableIcuBeds: 3,
//     emergencyBeds: 15,
//     availableEmergencyBeds: 8,
//     currentOpdLoad: 85,
//     maxOpdCapacity: 120,
//   },
//   {
//     id: "h2",
//     name: "Metro Medical Center",
//     address: "456 Health Ave, Midtown",
//     phone: "+1-555-0102",
//     totalBeds: 150,
//     availableBeds: 32,
//     icuBeds: 15,
//     availableIcuBeds: 5,
//     emergencyBeds: 12,
//     availableEmergencyBeds: 4,
//     currentOpdLoad: 67,
//     maxOpdCapacity: 100,
//   },
//   {
//     id: "h3",
//     name: "Regional Specialty Hospital",
//     address: "789 Care Blvd, Uptown",
//     phone: "+1-555-0103",
//     totalBeds: 300,
//     availableBeds: 78,
//     icuBeds: 25,
//     availableIcuBeds: 7,
//     emergencyBeds: 20,
//     availableEmergencyBeds: 12,
//     currentOpdLoad: 142,
//     maxOpdCapacity: 180,
//   },
// ]

// export const mockPatients: Patient[] = [
//   {
//     id: "p1",
//     name: "John Smith",
//     age: 45,
//     gender: "Male",
//     phone: "+1-555-1001",
//     email: "john.smith@email.com",
//     emergencyContact: "+1-555-1002",
//     status: "Waiting",
//     queuePosition: 3,
//     department: "Cardiology",
//     assignedDoctor: "Dr. Sarah Johnson",
//   },
//   {
//     id: "p2",
//     name: "Maria Garcia",
//     age: 32,
//     gender: "Female",
//     phone: "+1-555-1003",
//     email: "maria.garcia@email.com",
//     emergencyContact: "+1-555-1004",
//     status: "Admitted",
//     admissionDate: "2024-01-15",
//     bedNumber: "ICU-05",
//     department: "Emergency",
//     assignedDoctor: "Dr. Michael Chen",
//   },
//   {
//     id: "p3",
//     name: "Robert Wilson",
//     age: 67,
//     gender: "Male",
//     phone: "+1-555-1005",
//     email: "robert.wilson@email.com",
//     emergencyContact: "+1-555-1006",
//     status: "In Treatment",
//     department: "Orthopedics",
//     assignedDoctor: "Dr. Emily Davis",
//   },
// ]

// export const mockDoctors: Doctor[] = [
//   {
//     id: "d1",
//     name: "Dr. Sarah Johnson",
//     specialization: "Cardiology",
//     department: "Cardiology",
//     phone: "+1-555-2001",
//     email: "sarah.johnson@hospital.com",
//     availableSlots: ["09:00", "10:30", "14:00", "15:30"],
//     currentPatients: 8,
//     maxPatients: 12,
//   },
//   {
//     id: "d2",
//     name: "Dr. Michael Chen",
//     specialization: "Emergency Medicine",
//     department: "Emergency",
//     phone: "+1-555-2002",
//     email: "michael.chen@hospital.com",
//     availableSlots: ["08:00", "12:00", "16:00", "20:00"],
//     currentPatients: 15,
//     maxPatients: 20,
//   },
//   {
//     id: "d3",
//     name: "Dr. Emily Davis",
//     specialization: "Orthopedic Surgery",
//     department: "Orthopedics",
//     phone: "+1-555-2003",
//     email: "emily.davis@hospital.com",
//     availableSlots: ["08:30", "11:00", "13:30", "16:00"],
//     currentPatients: 6,
//     maxPatients: 10,
//   },
// ]

// export const mockInventory: InventoryItem[] = [
//   {
//     id: "i1",
//     name: "Paracetamol 500mg",
//     category: "Medicine",
//     currentStock: 150,
//     minStock: 100,
//     maxStock: 500,
//     unit: "tablets",
//     expiryDate: "2024-12-31",
//     supplier: "PharmaCorp",
//     lastRestocked: "2024-01-10",
//   },
//   {
//     id: "i2",
//     name: "Surgical Masks",
//     category: "Supplies",
//     currentStock: 45,
//     minStock: 100,
//     maxStock: 1000,
//     unit: "pieces",
//     supplier: "MedSupply Inc",
//     lastRestocked: "2024-01-08",
//   },
//   {
//     id: "i3",
//     name: "Blood Pressure Monitor",
//     category: "Equipment",
//     currentStock: 8,
//     minStock: 5,
//     maxStock: 15,
//     unit: "units",
//     supplier: "MedTech Solutions",
//     lastRestocked: "2024-01-05",
//   },
// ]

// export const mockAppointments: Appointment[] = [
//   {
//     id: "a1",
//     patientId: "p1",
//     doctorId: "d1",
//     date: "2024-01-20",
//     time: "10:30",
//     status: "Scheduled",
//     department: "Cardiology",
//     type: "Consultation",
//   },
//   {
//     id: "a2",
//     patientId: "p3",
//     doctorId: "d3",
//     date: "2024-01-20",
//     time: "14:00",
//     status: "In Progress",
//     department: "Orthopedics",
//     type: "Follow-up",
//   },
// ]


// Mock data for the Smart Hospital Platform
export interface Hospital {
  id: string
  name: string
  address: string
  phone: string
  totalBeds: number
  availableBeds: number
  icuBeds: number
  availableIcuBeds: number
  emergencyBeds: number
  availableEmergencyBeds: number
  currentOpdLoad: number
  maxOpdCapacity: number
}

export interface Patient {
  id: string
  name: string
  age: number
  gender: "Male" | "Female" | "Other"
  phone: string
  email: string
  emergencyContact: string
  admissionDate?: string
  dischargeDate?: string
  status: "Waiting" | "In Treatment" | "Admitted" | "Discharged"
  queuePosition?: number
  assignedDoctor?: string
  bedNumber?: string
  department: string
}

export interface Doctor {
  id: string
  name: string
  specialization: string
  department: string
  phone: string
  email: string
  availableSlots: string[]
  currentPatients: number
  maxPatients: number
}

export interface InventoryItem {
  id: string
  name: string
  category: "Medicine" | "Equipment" | "Supplies"
  currentStock: number
  minStock: number
  maxStock: number
  unit: string
  expiryDate?: string
  supplier: string
  lastRestocked: string
}

export interface Appointment {
  id: string
  patientId: string
  doctorId: string
  date: string
  time: string
  status: "Scheduled" | "In Progress" | "Completed" | "Cancelled"
  department: string
  type: "Consultation" | "Follow-up" | "Emergency"
}

// Mock data
export const mockHospitals: Hospital[] = [
  /*
  {
    id: "h1",
    name: "City General Hospital",
    address: "123 Main St, Downtown",
    phone: "+1-555-0101",
    totalBeds: 200,
    availableBeds: 45,
    icuBeds: 20,
    availableIcuBeds: 3,
    emergencyBeds: 15,
    availableEmergencyBeds: 8,
    currentOpdLoad: 85,
    maxOpdCapacity: 120,
  },
  {
    id: "h2",
    name: "Metro Medical Center",
    address: "456 Health Ave, Midtown",
    phone: "+1-555-0102",
    totalBeds: 150,
    availableBeds: 32,
    icuBeds: 15,
    availableIcuBeds: 5,
    emergencyBeds: 12,
    availableEmergencyBeds: 4,
    currentOpdLoad: 67,
    maxOpdCapacity: 100,
  },
  {
    id: "h3",
    name: "Regional Specialty Hospital",
    address: "789 Care Blvd, Uptown",
    phone: "+1-555-0103",
    totalBeds: 300,
    availableBeds: 78,
    icuBeds: 25,
    availableIcuBeds: 7,
    emergencyBeds: 20,
    availableEmergencyBeds: 12,
    currentOpdLoad: 142,
    maxOpdCapacity: 180,
  },
  */
]

export const mockPatients: Patient[] = [
  /*
  {
    id: "p1",
    name: "John Smith",
    age: 45,
    gender: "Male",
    phone: "+1-555-1001",
    email: "john.smith@email.com",
    emergencyContact: "+1-555-1002",
    status: "Waiting",
    queuePosition: 3,
    department: "Cardiology",
    assignedDoctor: "Dr. Sarah Johnson",
  },
  {
    id: "p2",
    name: "Maria Garcia",
    age: 32,
    gender: "Female",
    phone: "+1-555-1003",
    email: "maria.garcia@email.com",
    emergencyContact: "+1-555-1004",
    status: "Admitted",
    admissionDate: "2024-01-15",
    bedNumber: "ICU-05",
    department: "Emergency",
    assignedDoctor: "Dr. Michael Chen",
  },
  {
    id: "p3",
    name: "Robert Wilson",
    age: 67,
    gender: "Male",
    phone: "+1-555-1005",
    email: "robert.wilson@email.com",
    emergencyContact: "+1-555-1006",
    status: "In Treatment",
    department: "Orthopedics",
    assignedDoctor: "Dr. Emily Davis",
  },
  */
]

export const mockDoctors: Doctor[] = [
  /*
  {
    id: "d1",
    name: "Dr. Sarah Johnson",
    specialization: "Cardiology",
    department: "Cardiology",
    phone: "+1-555-2001",
    email: "sarah.johnson@hospital.com",
    availableSlots: ["09:00", "10:30", "14:00", "15:30"],
    currentPatients: 8,
    maxPatients: 12,
  },
  {
    id: "d2",
    name: "Dr. Michael Chen",
    specialization: "Emergency Medicine",
    department: "Emergency",
    phone: "+1-555-2002",
    email: "michael.chen@hospital.com",
    availableSlots: ["08:00", "12:00", "16:00", "20:00"],
    currentPatients: 15,
    maxPatients: 20,
  },
  {
    id: "d3",
    name: "Dr. Emily Davis",
    specialization: "Orthopedic Surgery",
    department: "Orthopedics",
    phone: "+1-555-2003",
    email: "emily.davis@hospital.com",
    availableSlots: ["08:30", "11:00", "13:30", "16:00"],
    currentPatients: 6,
    maxPatients: 10,
  },
  */
]

export const mockInventory: InventoryItem[] = [
  /*
  {
    id: "i1",
    name: "Paracetamol 500mg",
    category: "Medicine",
    currentStock: 150,
    minStock: 100,
    maxStock: 500,
    unit: "tablets",
    expiryDate: "2024-12-31",
    supplier: "PharmaCorp",
    lastRestocked: "2024-01-10",
  },
  {
    id: "i2",
    name: "Surgical Masks",
    category: "Supplies",
    currentStock: 45,
    minStock: 100,
    maxStock: 1000,
    unit: "pieces",
    supplier: "MedSupply Inc",
    lastRestocked: "2024-01-08",
  },
  {
    id: "i3",
    name: "Blood Pressure Monitor",
    category: "Equipment",
    currentStock: 8,
    minStock: 5,
    maxStock: 15,
    unit: "units",
    supplier: "MedTech Solutions",
    lastRestocked: "2024-01-05",
  },
  */
]

export const mockAppointments: Appointment[] = [
  /*
  {
    id: "a1",
    patientId: "p1",
    doctorId: "d1",
    date: "2024-01-20",
    time: "10:30",
    status: "Scheduled",
    department: "Cardiology",
    type: "Consultation",
  },
  {
    id: "a2",
    patientId: "p3",
    doctorId: "d3",
    date: "2024-01-20",
    time: "14:00",
    status: "In Progress",
    department: "Orthopedics",
    type: "Follow-up",
  },
  */
]
