// export interface QueueEntry {
//   id: string
//   patientId: string
//   patientName: string
//   doctorId: string
//   doctorName: string
//   department: string
//   appointmentTime: string
//   queuePosition: number
//   estimatedWaitTime: number // in minutes
//   status: "Waiting" | "In Progress" | "Completed" | "Skipped"
//   priority: "Normal" | "Urgent" | "Emergency"
// }

// export interface BedInfo {
//   id: string
//   bedNumber: string
//   bedType: "General" | "ICU" | "Emergency" | "Private"
//   ward: string
//   floor: number
//   isOccupied: boolean
//   patientId?: string
//   patientName?: string
//   admissionDate?: string
//   expectedDischarge?: string
//   assignedDoctor?: string
// }

// export interface HospitalStats {
//   totalBeds: number
//   availableBeds: number
//   occupancyRate: number
//   icuBeds: number
//   availableIcuBeds: number
//   icuOccupancyRate: number
//   emergencyBeds: number
//   availableEmergencyBeds: number
//   emergencyOccupancyRate: number
//   currentOpdLoad: number
//   maxOpdCapacity: number
//   opdUtilization: number
//   averageWaitTime: number
// }

// // Mock OPD Queue data
// export const mockOpdQueue: QueueEntry[] = [
//   {
//     id: "q1",
//     patientId: "p1",
//     patientName: "John Smith",
//     doctorId: "d1",
//     doctorName: "Dr. Sarah Johnson",
//     department: "Cardiology",
//     appointmentTime: "10:30",
//     queuePosition: 1,
//     estimatedWaitTime: 0,
//     status: "In Progress",
//     priority: "Normal",
//   },
//   {
//     id: "q2",
//     patientId: "p2",
//     patientName: "Maria Garcia",
//     doctorId: "d1",
//     doctorName: "Dr. Sarah Johnson",
//     department: "Cardiology",
//     appointmentTime: "11:00",
//     queuePosition: 2,
//     estimatedWaitTime: 25,
//     status: "Waiting",
//     priority: "Urgent",
//   },
//   {
//     id: "q3",
//     patientId: "p3",
//     patientName: "Robert Wilson",
//     doctorId: "d2",
//     doctorName: "Dr. Michael Chen",
//     department: "Emergency",
//     appointmentTime: "11:15",
//     queuePosition: 1,
//     estimatedWaitTime: 10,
//     status: "Waiting",
//     priority: "Emergency",
//   },
//   {
//     id: "q4",
//     patientId: "p4",
//     patientName: "Lisa Anderson",
//     doctorId: "d3",
//     doctorName: "Dr. Emily Davis",
//     department: "Orthopedics",
//     appointmentTime: "11:30",
//     queuePosition: 3,
//     estimatedWaitTime: 45,
//     status: "Waiting",
//     priority: "Normal",
//   },
//   {
//     id: "q5",
//     patientId: "p5",
//     patientName: "David Brown",
//     doctorId: "d1",
//     doctorName: "Dr. Sarah Johnson",
//     department: "Cardiology",
//     appointmentTime: "12:00",
//     queuePosition: 3,
//     estimatedWaitTime: 55,
//     status: "Waiting",
//     priority: "Normal",
//   },
// ]

// // Mock Bed data
// export const mockBeds: BedInfo[] = [
//   // ICU Beds
//   {
//     id: "bed1",
//     bedNumber: "ICU-01",
//     bedType: "ICU",
//     ward: "ICU Ward",
//     floor: 2,
//     isOccupied: true,
//     patientId: "p2",
//     patientName: "Maria Garcia",
//     admissionDate: "2024-01-15",
//     expectedDischarge: "2024-01-22",
//     assignedDoctor: "Dr. Michael Chen",
//   },
//   {
//     id: "bed2",
//     bedNumber: "ICU-02",
//     bedType: "ICU",
//     ward: "ICU Ward",
//     floor: 2,
//     isOccupied: true,
//     patientId: "p6",
//     patientName: "James Wilson",
//     admissionDate: "2024-01-18",
//     expectedDischarge: "2024-01-25",
//     assignedDoctor: "Dr. Sarah Johnson",
//   },
//   {
//     id: "bed3",
//     bedNumber: "ICU-03",
//     bedType: "ICU",
//     ward: "ICU Ward",
//     floor: 2,
//     isOccupied: false,
//   },
//   // General Beds
//   {
//     id: "bed4",
//     bedNumber: "GEN-101",
//     bedType: "General",
//     ward: "General Ward A",
//     floor: 1,
//     isOccupied: true,
//     patientId: "p3",
//     patientName: "Robert Wilson",
//     admissionDate: "2024-01-19",
//     expectedDischarge: "2024-01-23",
//     assignedDoctor: "Dr. Emily Davis",
//   },
//   {
//     id: "bed5",
//     bedNumber: "GEN-102",
//     bedType: "General",
//     ward: "General Ward A",
//     floor: 1,
//     isOccupied: false,
//   },
//   {
//     id: "bed6",
//     bedNumber: "GEN-103",
//     bedType: "General",
//     ward: "General Ward A",
//     floor: 1,
//     isOccupied: true,
//     patientId: "p7",
//     patientName: "Anna Thompson",
//     admissionDate: "2024-01-20",
//     expectedDischarge: "2024-01-24",
//     assignedDoctor: "Dr. Sarah Johnson",
//   },
//   // Emergency Beds
//   {
//     id: "bed7",
//     bedNumber: "ER-01",
//     bedType: "Emergency",
//     ward: "Emergency Ward",
//     floor: 1,
//     isOccupied: false,
//   },
//   {
//     id: "bed8",
//     bedNumber: "ER-02",
//     bedType: "Emergency",
//     ward: "Emergency Ward",
//     floor: 1,
//     isOccupied: true,
//     patientId: "p8",
//     patientName: "Michael Davis",
//     admissionDate: "2024-01-20",
//     assignedDoctor: "Dr. Michael Chen",
//   },
// ]

// // Hospital data service
// export class HospitalDataService {
//   static getOpdQueue(): QueueEntry[] {
//     return mockOpdQueue.sort((a, b) => {
//       // Sort by priority first, then by queue position
//       const priorityOrder = { Emergency: 0, Urgent: 1, Normal: 2 }
//       if (priorityOrder[a.priority] !== priorityOrder[b.priority]) {
//         return priorityOrder[a.priority] - priorityOrder[b.priority]
//       }
//       return a.queuePosition - b.queuePosition
//     })
//   }

//   static getBeds(): BedInfo[] {
//     return mockBeds
//   }

//   static getHospitalStats(): HospitalStats {
//     const beds = this.getBeds()
//     const totalBeds = beds.length
//     const occupiedBeds = beds.filter((bed) => bed.isOccupied).length
//     const availableBeds = totalBeds - occupiedBeds

//     const icuBeds = beds.filter((bed) => bed.bedType === "ICU")
//     const occupiedIcuBeds = icuBeds.filter((bed) => bed.isOccupied).length
//     const availableIcuBeds = icuBeds.length - occupiedIcuBeds

//     const emergencyBeds = beds.filter((bed) => bed.bedType === "Emergency")
//     const occupiedEmergencyBeds = emergencyBeds.filter((bed) => bed.isOccupied).length
//     const availableEmergencyBeds = emergencyBeds.length - occupiedEmergencyBeds

//     const queue = this.getOpdQueue()
//     const currentOpdLoad = queue.filter((entry) => entry.status !== "Completed").length
//     const maxOpdCapacity = 120
//     const averageWaitTime = queue.reduce((sum, entry) => sum + entry.estimatedWaitTime, 0) / queue.length || 0

//     return {
//       totalBeds,
//       availableBeds,
//       occupancyRate: (occupiedBeds / totalBeds) * 100,
//       icuBeds: icuBeds.length,
//       availableIcuBeds,
//       icuOccupancyRate: (occupiedIcuBeds / icuBeds.length) * 100,
//       emergencyBeds: emergencyBeds.length,
//       availableEmergencyBeds,
//       emergencyOccupancyRate: (occupiedEmergencyBeds / emergencyBeds.length) * 100,
//       currentOpdLoad,
//       maxOpdCapacity,
//       opdUtilization: (currentOpdLoad / maxOpdCapacity) * 100,
//       averageWaitTime: Math.round(averageWaitTime),
//     }
//   }

//   static updateQueueStatus(queueId: string, status: QueueEntry["status"]): void {
//     const entry = mockOpdQueue.find((q) => q.id === queueId)
//     if (entry) {
//       entry.status = status
//       if (status === "In Progress") {
//         // Update wait times for other patients
//         this.recalculateWaitTimes()
//       }
//     }
//   }

//   static callNextPatient(doctorId: string): QueueEntry | null {
//     const waitingPatients = mockOpdQueue
//       .filter((q) => q.doctorId === doctorId && q.status === "Waiting")
//       .sort((a, b) => a.queuePosition - b.queuePosition)

//     if (waitingPatients.length > 0) {
//       const nextPatient = waitingPatients[0]
//       nextPatient.status = "In Progress"
//       nextPatient.estimatedWaitTime = 0
//       this.recalculateWaitTimes()
//       return nextPatient
//     }
//     return null
//   }

//   private static recalculateWaitTimes(): void {
//     // Recalculate estimated wait times based on current queue status
//     const avgConsultationTime = 20 // minutes
//     mockOpdQueue.forEach((entry) => {
//       if (entry.status === "Waiting") {
//         const position = entry.queuePosition
//         entry.estimatedWaitTime = position * avgConsultationTime
//       }
//     })
//   }
// }


export interface QueueEntry {
  id: string
  patientId: string
  patientName: string
  doctorId: string
  doctorName: string
  department: string
  appointmentTime: string
  queuePosition: number
  estimatedWaitTime: number // in minutes
  status: "Waiting" | "In Progress" | "Completed" | "Skipped"
  priority: "Normal" | "Urgent" | "Emergency"
}

export interface BedInfo {
  id: string
  bedNumber: string
  bedType: "General" | "ICU" | "Emergency" | "Private"
  ward: string
  floor: number
  isOccupied: boolean
  patientId?: string
  patientName?: string
  admissionDate?: string
  expectedDischarge?: string
  assignedDoctor?: string
}

export interface HospitalStats {
  totalBeds: number
  availableBeds: number
  occupancyRate: number
  icuBeds: number
  availableIcuBeds: number
  icuOccupancyRate: number
  emergencyBeds: number
  availableEmergencyBeds: number
  emergencyOccupancyRate: number
  currentOpdLoad: number
  maxOpdCapacity: number
  opdUtilization: number
  averageWaitTime: number
}

// Mock OPD Queue data
export const mockOpdQueue: QueueEntry[] = [
  /*
  {
    id: "q1",
    patientId: "p1",
    patientName: "John Smith",
    doctorId: "d1",
    doctorName: "Dr. Sarah Johnson",
    department: "Cardiology",
    appointmentTime: "10:30",
    queuePosition: 1,
    estimatedWaitTime: 0,
    status: "In Progress",
    priority: "Normal",
  },
  {
    id: "q2",
    patientId: "p2",
    patientName: "Maria Garcia",
    doctorId: "d1",
    doctorName: "Dr. Sarah Johnson",
    department: "Cardiology",
    appointmentTime: "11:00",
    queuePosition: 2,
    estimatedWaitTime: 25,
    status: "Waiting",
    priority: "Urgent",
  },
  {
    id: "q3",
    patientId: "p3",
    patientName: "Robert Wilson",
    doctorId: "d2",
    doctorName: "Dr. Michael Chen",
    department: "Emergency",
    appointmentTime: "11:15",
    queuePosition: 1,
    estimatedWaitTime: 10,
    status: "Waiting",
    priority: "Emergency",
  },
  {
    id: "q4",
    patientId: "p4",
    patientName: "Lisa Anderson",
    doctorId: "d3",
    doctorName: "Dr. Emily Davis",
    department: "Orthopedics",
    appointmentTime: "11:30",
    queuePosition: 3,
    estimatedWaitTime: 45,
    status: "Waiting",
    priority: "Normal",
  },
  {
    id: "q5",
    patientId: "p5",
    patientName: "David Brown",
    doctorId: "d1",
    doctorName: "Dr. Sarah Johnson",
    department: "Cardiology",
    appointmentTime: "12:00",
    queuePosition: 3,
    estimatedWaitTime: 55,
    status: "Waiting",
    priority: "Normal",
  },
  */
]

// Mock Bed data
export const mockBeds: BedInfo[] = [
  /*
  // ICU Beds
  {
    id: "bed1",
    bedNumber: "ICU-01",
    bedType: "ICU",
    ward: "ICU Ward",
    floor: 2,
    isOccupied: true,
    patientId: "p2",
    patientName: "Maria Garcia",
    admissionDate: "2024-01-15",
    expectedDischarge: "2024-01-22",
    assignedDoctor: "Dr. Michael Chen",
  },
  {
    id: "bed2",
    bedNumber: "ICU-02",
    bedType: "ICU",
    ward: "ICU Ward",
    floor: 2,
    isOccupied: true,
    patientId: "p6",
    patientName: "James Wilson",
    admissionDate: "2024-01-18",
    expectedDischarge: "2024-01-25",
    assignedDoctor: "Dr. Sarah Johnson",
  },
  {
    id: "bed3",
    bedNumber: "ICU-03",
    bedType: "ICU",
    ward: "ICU Ward",
    floor: 2,
    isOccupied: false,
  },
  // General Beds
  {
    id: "bed4",
    bedNumber: "GEN-101",
    bedType: "General",
    ward: "General Ward A",
    floor: 1,
    isOccupied: true,
    patientId: "p3",
    patientName: "Robert Wilson",
    admissionDate: "2024-01-19",
    expectedDischarge: "2024-01-23",
    assignedDoctor: "Dr. Emily Davis",
  },
  {
    id: "bed5",
    bedNumber: "GEN-102",
    bedType: "General",
    ward: "General Ward A",
    floor: 1,
    isOccupied: false,
  },
  {
    id: "bed6",
    bedNumber: "GEN-103",
    bedType: "General",
    ward: "General Ward A",
    floor: 1,
    isOccupied: true,
    patientId: "p7",
    patientName: "Anna Thompson",
    admissionDate: "2024-01-20",
    expectedDischarge: "2024-01-24",
    assignedDoctor: "Dr. Sarah Johnson",
  },
  // Emergency Beds
  {
    id: "bed7",
    bedNumber: "ER-01",
    bedType: "Emergency",
    ward: "Emergency Ward",
    floor: 1,
    isOccupied: false,
  },
  {
    id: "bed8",
    bedNumber: "ER-02",
    bedType: "Emergency",
    ward: "Emergency Ward",
    floor: 1,
    isOccupied: true,
    patientId: "p8",
    patientName: "Michael Davis",
    admissionDate: "2024-01-20",
    assignedDoctor: "Dr. Michael Chen",
  },
  */
]

// Hospital data service
export class HospitalDataService {
  static getOpdQueue(): QueueEntry[] {
    return mockOpdQueue.sort((a, b) => {
      // Sort by priority first, then by queue position
      const priorityOrder = { Emergency: 0, Urgent: 1, Normal: 2 }
      if (priorityOrder[a.priority] !== priorityOrder[b.priority]) {
        return priorityOrder[a.priority] - priorityOrder[b.priority]
      }
      return a.queuePosition - b.queuePosition
    })
  }

  static getBeds(): BedInfo[] {
    return mockBeds
  }

  static getHospitalStats(): HospitalStats {
    const beds = this.getBeds()
    const totalBeds = beds.length
    const occupiedBeds = beds.filter((bed) => bed.isOccupied).length
    const availableBeds = totalBeds - occupiedBeds

    const icuBeds = beds.filter((bed) => bed.bedType === "ICU")
    const occupiedIcuBeds = icuBeds.filter((bed) => bed.isOccupied).length
    const availableIcuBeds = icuBeds.length - occupiedIcuBeds

    const emergencyBeds = beds.filter((bed) => bed.bedType === "Emergency")
    const occupiedEmergencyBeds = emergencyBeds.filter((bed) => bed.isOccupied).length
    const availableEmergencyBeds = emergencyBeds.length - occupiedEmergencyBeds

    const queue = this.getOpdQueue()
    const currentOpdLoad = queue.filter((entry) => entry.status !== "Completed").length
    const maxOpdCapacity = 120
    const averageWaitTime = queue.reduce((sum, entry) => sum + entry.estimatedWaitTime, 0) / queue.length || 0

    return {
      totalBeds,
      availableBeds,
      occupancyRate: (occupiedBeds / totalBeds) * 100,
      icuBeds: icuBeds.length,
      availableIcuBeds,
      icuOccupancyRate: (occupiedIcuBeds / icuBeds.length) * 100,
      emergencyBeds: emergencyBeds.length,
      availableEmergencyBeds,
      emergencyOccupancyRate: (occupiedEmergencyBeds / emergencyBeds.length) * 100,
      currentOpdLoad,
      maxOpdCapacity,
      opdUtilization: (currentOpdLoad / maxOpdCapacity) * 100,
      averageWaitTime: Math.round(averageWaitTime),
    }
  }

  static updateQueueStatus(queueId: string, status: QueueEntry["status"]): void {
    const entry = mockOpdQueue.find((q) => q.id === queueId)
    if (entry) {
      entry.status = status
      if (status === "In Progress") {
        // Update wait times for other patients
        this.recalculateWaitTimes()
      }
    }
  }

  static callNextPatient(doctorId: string): QueueEntry | null {
    const waitingPatients = mockOpdQueue
      .filter((q) => q.doctorId === doctorId && q.status === "Waiting")
      .sort((a, b) => a.queuePosition - b.queuePosition)

    if (waitingPatients.length > 0) {
      const nextPatient = waitingPatients[0]
      nextPatient.status = "In Progress"
      nextPatient.estimatedWaitTime = 0
      this.recalculateWaitTimes()
      return nextPatient
    }
    return null
  }

  private static recalculateWaitTimes(): void {
    // Recalculate estimated wait times based on current queue status
    const avgConsultationTime = 20 // minutes
    mockOpdQueue.forEach((entry) => {
      if (entry.status === "Waiting") {
        const position = entry.queuePosition
        entry.estimatedWaitTime = position * avgConsultationTime
      }
    })
  }
}
