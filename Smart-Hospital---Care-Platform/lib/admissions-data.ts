// export interface Admission {
//   id: string
//   patientId: string
//   patientName: string
//   age: number
//   gender: "Male" | "Female" | "Other"
//   phone: string
//   emergencyContact: string
//   bedId: string
//   bedNumber: string
//   admittingDoctorId: string
//   admittingDoctorName: string
//   admissionDate: string
//   expectedDischargeDate?: string
//   actualDischargeDate?: string
//   admissionType: "Regular" | "Emergency" | "Surgery" | "ICU"
//   diagnosis: string
//   treatmentPlan: string
//   status: "Active" | "Discharged" | "Transferred"
//   dischargeSummary?: string
//   totalCost: number
//   insuranceInfo?: {
//     provider: string
//     policyNumber: string
//     coverageAmount: number
//   }
// }

// export interface AdmissionForm {
//   patientId?: string
//   firstName: string
//   lastName: string
//   age: number
//   gender: "Male" | "Female" | "Other"
//   phone: string
//   email?: string
//   address: string
//   emergencyContactName: string
//   emergencyContactPhone: string
//   bloodGroup?: string
//   allergies?: string
//   medicalHistory?: string
//   admissionType: "Regular" | "Emergency" | "Surgery" | "ICU"
//   diagnosis: string
//   treatmentPlan: string
//   assignedDoctorId: string
//   expectedStayDuration: number // in days
//   insuranceProvider?: string
//   policyNumber?: string
// }

// // Mock admissions data
// export const mockAdmissions: Admission[] = [
//   {
//     id: "adm1",
//     patientId: "p2",
//     patientName: "Maria Garcia",
//     age: 32,
//     gender: "Female",
//     phone: "+1-555-3002",
//     emergencyContact: "+1-555-3012",
//     bedId: "bed2",
//     bedNumber: "ICU-02",
//     admittingDoctorId: "d2",
//     admittingDoctorName: "Dr. Michael Chen",
//     admissionDate: "2024-01-15T10:30:00",
//     expectedDischargeDate: "2024-01-22",
//     admissionType: "Emergency",
//     diagnosis: "Acute chest pain, suspected MI",
//     treatmentPlan: "Cardiac monitoring, medication, observation",
//     status: "Active",
//     totalCost: 15000,
//     insuranceInfo: {
//       provider: "HealthCare Plus",
//       policyNumber: "HC123456",
//       coverageAmount: 12000,
//     },
//   },
//   {
//     id: "adm2",
//     patientId: "p3",
//     patientName: "Robert Wilson",
//     age: 67,
//     gender: "Male",
//     phone: "+1-555-3003",
//     emergencyContact: "+1-555-3013",
//     bedId: "bed4",
//     bedNumber: "GEN-101",
//     admittingDoctorId: "d1",
//     admittingDoctorName: "Dr. Sarah Johnson",
//     admissionDate: "2024-01-18T14:15:00",
//     expectedDischargeDate: "2024-01-23",
//     admissionType: "Regular",
//     diagnosis: "Hypertension management",
//     treatmentPlan: "Blood pressure monitoring, lifestyle counseling",
//     status: "Active",
//     totalCost: 8500,
//   },
//   {
//     id: "adm3",
//     patientId: "p7",
//     patientName: "Anna Thompson",
//     age: 28,
//     gender: "Female",
//     phone: "+1-555-3007",
//     emergencyContact: "+1-555-3017",
//     bedId: "bed6",
//     bedNumber: "GEN-103",
//     admittingDoctorId: "d1",
//     admittingDoctorName: "Dr. Sarah Johnson",
//     admissionDate: "2024-01-20T09:00:00",
//     expectedDischargeDate: "2024-01-24",
//     actualDischargeDate: "2024-01-21T16:30:00",
//     admissionType: "Surgery",
//     diagnosis: "Appendectomy",
//     treatmentPlan: "Post-operative care and monitoring",
//     status: "Discharged",
//     dischargeSummary: "Successful appendectomy. Patient recovered well. Follow-up in 2 weeks.",
//     totalCost: 12000,
//   },
// ]

// export class AdmissionsService {
//   static getAdmissions(): Admission[] {
//     return mockAdmissions.sort((a, b) => new Date(b.admissionDate).getTime() - new Date(a.admissionDate).getTime())
//   }

//   static getActiveAdmissions(): Admission[] {
//     return mockAdmissions.filter((admission) => admission.status === "Active")
//   }

//   static getAdmissionById(id: string): Admission | undefined {
//     return mockAdmissions.find((admission) => admission.id === id)
//   }

//   static createAdmission(formData: AdmissionForm): Admission {
//     const newAdmission: Admission = {
//       id: `adm${Date.now()}`,
//       patientId: formData.patientId || `p${Date.now()}`,
//       patientName: `${formData.firstName} ${formData.lastName}`,
//       age: formData.age,
//       gender: formData.gender,
//       phone: formData.phone,
//       emergencyContact: formData.emergencyContactPhone,
//       bedId: "bed_auto_assigned",
//       bedNumber: "AUTO-ASSIGN",
//       admittingDoctorId: formData.assignedDoctorId,
//       admittingDoctorName: "Dr. Auto Assigned",
//       admissionDate: new Date().toISOString(),
//       expectedDischargeDate: new Date(Date.now() + formData.expectedStayDuration * 24 * 60 * 60 * 1000)
//         .toISOString()
//         .split("T")[0],
//       admissionType: formData.admissionType,
//       diagnosis: formData.diagnosis,
//       treatmentPlan: formData.treatmentPlan,
//       status: "Active",
//       totalCost: 0,
//       insuranceInfo: formData.insuranceProvider
//         ? {
//             provider: formData.insuranceProvider,
//             policyNumber: formData.policyNumber || "",
//             coverageAmount: 0,
//           }
//         : undefined,
//     }

//     mockAdmissions.push(newAdmission)
//     return newAdmission
//   }

//   static updateAdmissionStatus(id: string, status: Admission["status"], dischargeSummary?: string): void {
//     const admission = mockAdmissions.find((adm) => adm.id === id)
//     if (admission) {
//       admission.status = status
//       if (status === "Discharged") {
//         admission.actualDischargeDate = new Date().toISOString()
//         admission.dischargeSummary = dischargeSummary
//       }
//     }
//   }

//   static getAdmissionStats() {
//     const total = mockAdmissions.length
//     const active = mockAdmissions.filter((adm) => adm.status === "Active").length
//     const discharged = mockAdmissions.filter((adm) => adm.status === "Discharged").length
//     const avgStayDuration = mockAdmissions
//       .filter((adm) => adm.actualDischargeDate)
//       .reduce((sum, adm) => {
//         const admission = new Date(adm.admissionDate)
//         const discharge = new Date(adm.actualDischargeDate!)
//         return sum + (discharge.getTime() - admission.getTime()) / (1000 * 60 * 60 * 24)
//       }, 0)

//     return {
//       total,
//       active,
//       discharged,
//       avgStayDuration: Math.round(avgStayDuration / discharged) || 0,
//     }
//   }
// }


export interface Admission {
  id: string
  patientId: string
  patientName: string
  age: number
  gender: "Male" | "Female" | "Other"
  phone: string
  emergencyContact: string
  bedId: string
  bedNumber: string
  admittingDoctorId: string
  admittingDoctorName: string
  admissionDate: string
  expectedDischargeDate?: string
  actualDischargeDate?: string
  admissionType: "Regular" | "Emergency" | "Surgery" | "ICU"
  diagnosis: string
  treatmentPlan: string
  status: "Active" | "Discharged" | "Transferred"
  dischargeSummary?: string
  totalCost: number
  insuranceInfo?: {
    provider: string
    policyNumber: string
    coverageAmount: number
  }
}

export interface AdmissionForm {
  patientId?: string
  firstName: string
  lastName: string
  age: number
  gender: "Male" | "Female" | "Other"
  phone: string
  email?: string
  address: string
  emergencyContactName: string
  emergencyContactPhone: string
  bloodGroup?: string
  allergies?: string
  medicalHistory?: string
  admissionType: "Regular" | "Emergency" | "Surgery" | "ICU"
  diagnosis: string
  treatmentPlan: string
  assignedDoctorId: string
  expectedStayDuration: number // in days
  insuranceProvider?: string
  policyNumber?: string
}

// Mock admissions data
export const mockAdmissions: Admission[] = [
  /*

  // Example entries commented out to keep file clean while preserving format.
  // Uncomment or replace with faker-generated entries when seeding.

  {
    id: "adm1",
    patientId: "p2",
    patientName: "Maria Garcia",
    age: 32,
    gender: "Female",
    phone: "+1-555-3002",
    emergencyContact: "+1-555-3012",
    bedId: "bed2",
    bedNumber: "ICU-02",
    admittingDoctorId: "d2",
    admittingDoctorName: "Dr. Michael Chen",
    admissionDate: "2024-01-15T10:30:00",
    expectedDischargeDate: "2024-01-22",
    admissionType: "Emergency",
    diagnosis: "Acute chest pain, suspected MI",
    treatmentPlan: "Cardiac monitoring, medication, observation",
    status: "Active",
    totalCost: 15000,
    insuranceInfo: {
      provider: "HealthCare Plus",
      policyNumber: "HC123456",
      coverageAmount: 12000,
    },
  },
  {
    id: "adm2",
    patientId: "p3",
    patientName: "Robert Wilson",
    age: 67,
    gender: "Male",
    phone: "+1-555-3003",
    emergencyContact: "+1-555-3013",
    bedId: "bed4",
    bedNumber: "GEN-101",
    admittingDoctorId: "d1",
    admittingDoctorName: "Dr. Sarah Johnson",
    admissionDate: "2024-01-18T14:15:00",
    expectedDischargeDate: "2024-01-23",
    admissionType: "Regular",
    diagnosis: "Hypertension management",
    treatmentPlan: "Blood pressure monitoring, lifestyle counseling",
    status: "Active",
    totalCost: 8500,
  },
  {
    id: "adm3",
    patientId: "p7",
    patientName: "Anna Thompson",
    age: 28,
    gender: "Female",
    phone: "+1-555-3007",
    emergencyContact: "+1-555-3017",
    bedId: "bed6",
    bedNumber: "GEN-103",
    admittingDoctorId: "d1",
    admittingDoctorName: "Dr. Sarah Johnson",
    admissionDate: "2024-01-20T09:00:00",
    expectedDischargeDate: "2024-01-24",
    actualDischargeDate: "2024-01-21T16:30:00",
    admissionType: "Surgery",
    diagnosis: "Appendectomy",
    treatmentPlan: "Post-operative care and monitoring",
    status: "Discharged",
    dischargeSummary: "Successful appendectomy. Patient recovered well. Follow-up in 2 weeks.",
    totalCost: 12000,
  },

  */
]

export class AdmissionsService {
  static getAdmissions(): Admission[] {
    return mockAdmissions.sort((a, b) => new Date(b.admissionDate).getTime() - new Date(a.admissionDate).getTime())
  }

  static getActiveAdmissions(): Admission[] {
    return mockAdmissions.filter((admission) => admission.status === "Active")
  }

  static getAdmissionById(id: string): Admission | undefined {
    return mockAdmissions.find((admission) => admission.id === id)
  }

  static createAdmission(formData: AdmissionForm): Admission {
    const newAdmission: Admission = {
      id: `adm${Date.now()}`,
      patientId: formData.patientId || `p${Date.now()}`,
      patientName: `${formData.firstName} ${formData.lastName}`,
      age: formData.age,
      gender: formData.gender,
      phone: formData.phone,
      emergencyContact: formData.emergencyContactPhone,
      bedId: "bed_auto_assigned",
      bedNumber: "AUTO-ASSIGN",
      admittingDoctorId: formData.assignedDoctorId,
      admittingDoctorName: "Dr. Auto Assigned",
      admissionDate: new Date().toISOString(),
      expectedDischargeDate: new Date(Date.now() + formData.expectedStayDuration * 24 * 60 * 60 * 1000)
        .toISOString()
        .split("T")[0],
      admissionType: formData.admissionType,
      diagnosis: formData.diagnosis,
      treatmentPlan: formData.treatmentPlan,
      status: "Active",
      totalCost: 0,
      insuranceInfo: formData.insuranceProvider
        ? {
            provider: formData.insuranceProvider,
            policyNumber: formData.policyNumber || "",
            coverageAmount: 0,
          }
        : undefined,
    }

    mockAdmissions.push(newAdmission)
    return newAdmission
  }

  static updateAdmissionStatus(id: string, status: Admission["status"], dischargeSummary?: string): void {
    const admission = mockAdmissions.find((adm) => adm.id === id)
    if (admission) {
      admission.status = status
      if (status === "Discharged") {
        admission.actualDischargeDate = new Date().toISOString()
        admission.dischargeSummary = dischargeSummary
      }
    }
  }

  static getAdmissionStats() {
    const total = mockAdmissions.length
    const active = mockAdmissions.filter((adm) => adm.status === "Active").length
    const discharged = mockAdmissions.filter((adm) => adm.status === "Discharged").length
    const avgStayDuration = mockAdmissions
      .filter((adm) => adm.actualDischargeDate)
      .reduce((sum, adm) => {
        const admission = new Date(adm.admissionDate)
        const discharge = new Date(adm.actualDischargeDate!)
        return sum + (discharge.getTime() - admission.getTime()) / (1000 * 60 * 60 * 24)
      }, 0)

    return {
      total,
      active,
      discharged,
      avgStayDuration: Math.round(avgStayDuration / discharged) || 0,
    }
  }
}
