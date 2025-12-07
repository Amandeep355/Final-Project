// export interface PatientAppointment {
//   id: string
//   patientId: string
//   doctorId: string
//   doctorName: string
//   department: string
//   appointmentDate: string
//   appointmentTime: string
//   status: "Scheduled" | "In Progress" | "Completed" | "Cancelled"
//   queuePosition?: number
//   estimatedWaitTime?: number
//   notes?: string
// }

// export interface PatientAdmission {
//   id: string
//   patientId: string
//   admissionDate: string
//   expectedDischarge?: string
//   actualDischarge?: string
//   bedNumber: string
//   ward: string
//   assignedDoctor: string
//   status: "Admitted" | "In Treatment" | "Ready for Discharge" | "Discharged"
//   diagnosis?: string
//   treatmentPlan?: string
// }

// export interface PatientProfile {
//   id: string
//   name: string
//   email: string
//   phone: string
//   dateOfBirth: string
//   gender: "Male" | "Female" | "Other"
//   address: string
//   emergencyContact: {
//     name: string
//     phone: string
//     relationship: string
//   }
//   medicalHistory: string[]
//   allergies: string[]
//   currentMedications: string[]
// }

// // Mock patient data
// export const mockPatientProfile: PatientProfile = {
//   id: "p1",
//   name: "John Smith",
//   email: "john.smith@email.com",
//   phone: "+1-555-0123",
//   dateOfBirth: "1985-03-15",
//   gender: "Male",
//   address: "123 Main St, City, State 12345",
//   emergencyContact: {
//     name: "Jane Smith",
//     phone: "+1-555-0124",
//     relationship: "Spouse",
//   },
//   medicalHistory: ["Hypertension", "Type 2 Diabetes"],
//   allergies: ["Penicillin", "Shellfish"],
//   currentMedications: ["Metformin 500mg", "Lisinopril 10mg"],
// }

// export const mockPatientAppointments: PatientAppointment[] = [
//   {
//     id: "apt1",
//     patientId: "p1",
//     doctorId: "d1",
//     doctorName: "Dr. Sarah Johnson",
//     department: "Cardiology",
//     appointmentDate: "2024-01-22",
//     appointmentTime: "10:30",
//     status: "Scheduled",
//     queuePosition: 1,
//     estimatedWaitTime: 0,
//     notes: "Follow-up consultation for cardiac evaluation",
//   },
//   {
//     id: "apt2",
//     patientId: "p1",
//     doctorId: "d3",
//     doctorName: "Dr. Emily Davis",
//     department: "Orthopedics",
//     appointmentDate: "2024-01-25",
//     appointmentTime: "14:00",
//     status: "Scheduled",
//     notes: "Knee pain assessment",
//   },
// ]

// export const mockPatientAdmissions: PatientAdmission[] = [
//   {
//     id: "adm1",
//     patientId: "p1",
//     admissionDate: "2024-01-20",
//     expectedDischarge: "2024-01-24",
//     bedNumber: "GEN-101",
//     ward: "General Ward A",
//     assignedDoctor: "Dr. Sarah Johnson",
//     status: "In Treatment",
//     diagnosis: "Cardiac monitoring",
//     treatmentPlan: "24-hour cardiac monitoring, medication adjustment",
//   },
// ]

// // Patient data service
// export class PatientDataService {
//   static getPatientProfile(patientId: string): PatientProfile | null {
//     return patientId === "p1" ? mockPatientProfile : null
//   }

//   static getPatientAppointments(patientId: string): PatientAppointment[] {
//     return mockPatientAppointments.filter((apt) => apt.patientId === patientId)
//   }

//   static getPatientAdmissions(patientId: string): PatientAdmission[] {
//     return mockPatientAdmissions.filter((adm) => adm.patientId === patientId)
//   }

//   static bookAppointment(appointment: Omit<PatientAppointment, "id" | "status">): PatientAppointment {
//     const newAppointment: PatientAppointment = {
//       ...appointment,
//       id: `apt${Date.now()}`,
//       status: "Scheduled",
//     }
//     mockPatientAppointments.push(newAppointment)
//     return newAppointment
//   }

//   static cancelAppointment(appointmentId: string): boolean {
//     const appointment = mockPatientAppointments.find((apt) => apt.id === appointmentId)
//     if (appointment) {
//       appointment.status = "Cancelled"
//       return true
//     }
//     return false
//   }

//   static getAvailableDoctors() {
//     return [
//       { id: "d1", name: "Dr. Sarah Johnson", department: "Cardiology" },
//       { id: "d2", name: "Dr. Michael Chen", department: "Emergency" },
//       { id: "d3", name: "Dr. Emily Davis", department: "Orthopedics" },
//       { id: "d4", name: "Dr. Robert Kim", department: "Internal Medicine" },
//       { id: "d5", name: "Dr. Lisa Wang", department: "Pediatrics" },
//     ]
//   }

//   static getAvailableTimeSlots(doctorId: string, date: string) {
//     // Mock availa "09:30", "10:00", "10:30", "11:00", "11:30", "14:00", "14:30", "15:00", "15:30", "16:00", ble time slots
//     return ["09:00","16:30"]
//   }
// }


export interface PatientAppointment {
  id: string
  patientId: string
  doctorId: string
  doctorName: string
  department: string
  appointmentDate: string
  appointmentTime: string
  status: "Scheduled" | "In Progress" | "Completed" | "Cancelled"
  queuePosition?: number
  estimatedWaitTime?: number
  notes?: string
}

export interface PatientAdmission {
  id: string
  patientId: string
  admissionDate: string
  expectedDischarge?: string
  actualDischarge?: string
  bedNumber: string
  ward: string
  assignedDoctor: string
  status: "Admitted" | "In Treatment" | "Ready for Discharge" | "Discharged"
  diagnosis?: string
  treatmentPlan?: string
}

export interface PatientProfile {
  id: string
  name: string
  email: string
  phone: string
  dateOfBirth: string
  gender: "Male" | "Female" | "Other"
  address: string
  emergencyContact: {
    name: string
    phone: string
    relationship: string
  }
  medicalHistory: string[]
  allergies: string[]
  currentMedications: string[]
}

// Mock patient data
export const mockPatientProfile: PatientProfile = 
/*
{
  id: "p1",
  name: "John Smith",
  email: "john.smith@email.com",
  phone: "+1-555-0123",
  dateOfBirth: "1985-03-15",
  gender: "Male",
  address: "123 Main St, City, State 12345",
  emergencyContact: {
    name: "Jane Smith",
    phone: "+1-555-0124",
    relationship: "Spouse",
  },
  medicalHistory: ["Hypertension", "Type 2 Diabetes"],
  allergies: ["Penicillin", "Shellfish"],
  currentMedications: ["Metformin 500mg", "Lisinopril 10mg"],
}
*/ null as any

export const mockPatientAppointments: PatientAppointment[] = [
  /*
  {
    id: "apt1",
    patientId: "p1",
    doctorId: "d1",
    doctorName: "Dr. Sarah Johnson",
    department: "Cardiology",
    appointmentDate: "2024-01-22",
    appointmentTime: "10:30",
    status: "Scheduled",
    queuePosition: 1,
    estimatedWaitTime: 0,
    notes: "Follow-up consultation for cardiac evaluation",
  },
  {
    id: "apt2",
    patientId: "p1",
    doctorId: "d3",
    doctorName: "Dr. Emily Davis",
    department: "Orthopedics",
    appointmentDate: "2024-01-25",
    appointmentTime: "14:00",
    status: "Scheduled",
    notes: "Knee pain assessment",
  },
  */
]

export const mockPatientAdmissions: PatientAdmission[] = [
  /*
  {
    id: "adm1",
    patientId: "p1",
    admissionDate: "2024-01-20",
    expectedDischarge: "2024-01-24",
    bedNumber: "GEN-101",
    ward: "General Ward A",
    assignedDoctor: "Dr. Sarah Johnson",
    status: "In Treatment",
    diagnosis: "Cardiac monitoring",
    treatmentPlan: "24-hour cardiac monitoring, medication adjustment",
  },
  */
]

// Patient data service
export class PatientDataService {
  static getPatientProfile(patientId: string): PatientProfile | null {
    return patientId === "p1" ? mockPatientProfile : null
  }

  static getPatientAppointments(patientId: string): PatientAppointment[] {
    return mockPatientAppointments.filter((apt) => apt.patientId === patientId)
  }

  static getPatientAdmissions(patientId: string): PatientAdmission[] {
    return mockPatientAdmissions.filter((adm) => adm.patientId === patientId)
  }

  static bookAppointment(appointment: Omit<PatientAppointment, "id" | "status">): PatientAppointment {
    const newAppointment: PatientAppointment = {
      ...appointment,
      id: `apt${Date.now()}`,
      status: "Scheduled",
    }
    mockPatientAppointments.push(newAppointment)
    return newAppointment
  }

  static cancelAppointment(appointmentId: string): boolean {
    const appointment = mockPatientAppointments.find((apt) => apt.id === appointmentId)
    if (appointment) {
      appointment.status = "Cancelled"
      return true
    }
    return false
  }

  static getAvailableDoctors() {
    return [
      // { id: "d1", name: "Dr. Sarah Johnson", department: "Cardiology" },
      // { id: "d2", name: "Dr. Michael Chen", department: "Emergency" },
      // { id: "d3", name: "Dr. Emily Davis", department: "Orthopedics" },
      // { id: "d4", name: "Dr. Robert Kim", department: "Internal Medicine" },
      // { id: "d5", name: "Dr. Lisa Wang", department: "Pediatrics" },
    ]
  }

  static getAvailableTimeSlots(doctorId: string, date: string) {
    // Mock availa..."16:00"
    return ["09:00", "16:30"]
  }
}
