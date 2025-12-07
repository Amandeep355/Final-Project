// export interface Medication {
//   id: string
//   name: string
//   genericName: string
//   category: string
//   dosageForm: "Tablet" | "Capsule" | "Injection" | "Syrup" | "Cream" | "Drops"
//   strength: string
//   currentStock: number
//   minStock: number
//   maxStock: number
//   unitPrice: number
//   expiryDate: string
//   batchNumber: string
//   supplier: string
// }

// export interface Prescription {
//   id: string
//   patientName: string
//   patientId: string
//   doctorName: string
//   medications: {
//     medicationId: string
//     medicationName: string
//     dosage: string
//     frequency: string
//     duration: string
//     quantity: number
//   }[]
//   status: "Pending" | "Dispensed" | "Partially Dispensed" | "Cancelled"
//   prescribedDate: string
//   dispensedDate?: string
//   totalAmount: number
// }

// export class PharmacyDataService {
//   private static medications: Medication[] = [
//     {
//       id: "MED001",
//       name: "Paracetamol",
//       genericName: "Acetaminophen",
//       category: "Analgesic",
//       dosageForm: "Tablet",
//       strength: "500mg",
//       currentStock: 500,
//       minStock: 100,
//       maxStock: 1000,
//       unitPrice: 0.5,
//       expiryDate: "2025-12-31",
//       batchNumber: "PAR2024001",
//       supplier: "MedSupply Co.",
//     },
//     {
//       id: "MED002",
//       name: "Amoxicillin",
//       genericName: "Amoxicillin",
//       category: "Antibiotic",
//       dosageForm: "Capsule",
//       strength: "250mg",
//       currentStock: 75,
//       minStock: 100,
//       maxStock: 500,
//       unitPrice: 1.25,
//       expiryDate: "2024-08-15",
//       batchNumber: "AMX2024002",
//       supplier: "PharmaCorp",
//     },
//   ]

//   private static prescriptions: Prescription[] = [
//     {
//       id: "RX001",
//       patientName: "John Doe",
//       patientId: "P001",
//       doctorName: "Dr. Smith",
//       medications: [
//         {
//           medicationId: "MED001",
//           medicationName: "Paracetamol",
//           dosage: "500mg",
//           frequency: "Twice daily",
//           duration: "5 days",
//           quantity: 10,
//         },
//       ],
//       status: "Pending",
//       prescribedDate: "2024-01-15",
//       totalAmount: 5.0,
//     },
//   ]

//   static getMedications(): Medication[] {
//     return this.medications
//   }

//   static getPrescriptions(): Prescription[] {
//     return this.prescriptions
//   }

//   static getLowStockMedications(): Medication[] {
//     return this.medications.filter((med) => med.currentStock <= med.minStock)
//   }

//   static getExpiringMedications(days = 30): Medication[] {
//     const futureDate = new Date()
//     futureDate.setDate(futureDate.getDate() + days)

//     return this.medications.filter((med) => {
//       const expiryDate = new Date(med.expiryDate)
//       return expiryDate <= futureDate
//     })
//   }

//   static dispensePrescription(prescriptionId: string): void {
//     const prescriptionIndex = this.prescriptions.findIndex((p) => p.id === prescriptionId)
//     if (prescriptionIndex !== -1) {
//       this.prescriptions[prescriptionIndex].status = "Dispensed"
//       this.prescriptions[prescriptionIndex].dispensedDate = new Date().toISOString().split("T")[0]

//       // Update medication stock
//       this.prescriptions[prescriptionIndex].medications.forEach((med) => {
//         const medicationIndex = this.medications.findIndex((m) => m.id === med.medicationId)
//         if (medicationIndex !== -1) {
//           this.medications[medicationIndex].currentStock -= med.quantity
//         }
//       })
//     }
//   }
// }


export interface Medication {
  id: string
  name: string
  genericName: string
  category: string
  dosageForm: "Tablet" | "Capsule" | "Injection" | "Syrup" | "Cream" | "Drops"
  strength: string
  currentStock: number
  minStock: number
  maxStock: number
  unitPrice: number
  expiryDate: string
  batchNumber: string
  supplier: string
}

export interface Prescription {
  id: string
  patientName: string
  patientId: string
  doctorName: string
  medications: {
    medicationId: string
    medicationName: string
    dosage: string
    frequency: string
    duration: string
    quantity: number
  }[]
  status: "Pending" | "Dispensed" | "Partially Dispensed" | "Cancelled"
  prescribedDate: string
  dispensedDate?: string
  totalAmount: number
}

export class PharmacyDataService {
  private static medications: Medication[] = [
    /*
    {
      id: "MED001",
      name: "Paracetamol",
      genericName: "Acetaminophen",
      category: "Analgesic",
      dosageForm: "Tablet",
      strength: "500mg",
      currentStock: 500,
      minStock: 100,
      maxStock: 1000,
      unitPrice: 0.5,
      expiryDate: "2025-12-31",
      batchNumber: "PAR2024001",
      supplier: "MedSupply Co.",
    },
    {
      id: "MED002",
      name: "Amoxicillin",
      genericName: "Amoxicillin",
      category: "Antibiotic",
      dosageForm: "Capsule",
      strength: "250mg",
      currentStock: 75,
      minStock: 100,
      maxStock: 500,
      unitPrice: 1.25,
      expiryDate: "2024-08-15",
      batchNumber: "AMX2024002",
      supplier: "PharmaCorp",
    },
    */
  ]

  private static prescriptions: Prescription[] = [
    /*
    {
      id: "RX001",
      patientName: "John Doe",
      patientId: "P001",
      doctorName: "Dr. Smith",
      medications: [
        {
          medicationId: "MED001",
          medicationName: "Paracetamol",
          dosage: "500mg",
          frequency: "Twice daily",
          duration: "5 days",
          quantity: 10,
        },
      ],
      status: "Pending",
      prescribedDate: "2024-01-15",
      totalAmount: 5.0,
    },
    */
  ]

  static getMedications(): Medication[] {
    return this.medications
  }

  static getPrescriptions(): Prescription[] {
    return this.prescriptions
  }

  static getLowStockMedications(): Medication[] {
    return this.medications.filter((med) => med.currentStock <= med.minStock)
  }

  static getExpiringMedications(days = 30): Medication[] {
    const futureDate = new Date()
    futureDate.setDate(futureDate.getDate() + days)

    return this.medications.filter((med) => {
      const expiryDate = new Date(med.expiryDate)
      return expiryDate <= futureDate
    })
  }

  static dispensePrescription(prescriptionId: string): void {
    const prescriptionIndex = this.prescriptions.findIndex((p) => p.id === prescriptionId)
    if (prescriptionIndex !== -1) {
      this.prescriptions[prescriptionIndex].status = "Dispensed"
      this.prescriptions[prescriptionIndex].dispensedDate = new Date().toISOString().split("T")[0]

      // Update medication stock
      this.prescriptions[prescriptionIndex].medications.forEach((med) => {
        const medicationIndex = this.medications.findIndex((m) => m.id === med.medicationId)
        if (medicationIndex !== -1) {
          this.medications[medicationIndex].currentStock -= med.quantity
        }
      })
    }
  }
}
