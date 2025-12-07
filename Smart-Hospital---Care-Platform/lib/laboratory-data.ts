// export interface LabTest {
//   id: string
//   patientName: string
//   patientId: string
//   testType: string
//   category: "Blood" | "Urine" | "Imaging" | "Pathology" | "Microbiology"
//   status: "Pending" | "In Progress" | "Completed" | "Reviewed"
//   priority: "Urgent" | "High" | "Normal" | "Low"
//   orderedBy: string
//   orderedDate: string
//   completedDate?: string
//   results?: string
//   normalRange?: string
// }

// export interface LabEquipment {
//   id: string
//   name: string
//   type: string
//   status: "Available" | "In Use" | "Maintenance" | "Out of Order"
//   location: string
//   lastMaintenance: string
//   nextMaintenance: string
//   utilizationRate: number
// }

// export class LaboratoryDataService {
//   private static labTests: LabTest[] = [
//     {
//       id: "LAB001",
//       patientName: "Alice Johnson",
//       patientId: "P001",
//       testType: "Complete Blood Count",
//       category: "Blood",
//       status: "Completed",
//       priority: "Normal",
//       orderedBy: "Dr. Smith",
//       orderedDate: "2024-01-15",
//       completedDate: "2024-01-15",
//       results: "WBC: 7.2, RBC: 4.5, Hemoglobin: 13.8",
//       normalRange: "WBC: 4.0-11.0, RBC: 4.2-5.4, Hgb: 12.0-15.5",
//     },
//     {
//       id: "LAB002",
//       patientName: "Bob Wilson",
//       patientId: "P002",
//       testType: "Chest X-Ray",
//       category: "Imaging",
//       status: "In Progress",
//       priority: "Urgent",
//       orderedBy: "Dr. Davis",
//       orderedDate: "2024-01-15",
//     },
//   ]

//   private static equipment: LabEquipment[] = [
//     {
//       id: "EQ001",
//       name: "Hematology Analyzer",
//       type: "Blood Analysis",
//       status: "Available",
//       location: "Lab Room A",
//       lastMaintenance: "2024-01-01",
//       nextMaintenance: "2024-04-01",
//       utilizationRate: 85,
//     },
//     {
//       id: "EQ002",
//       name: "X-Ray Machine",
//       type: "Imaging",
//       status: "In Use",
//       location: "Radiology",
//       lastMaintenance: "2023-12-15",
//       nextMaintenance: "2024-03-15",
//       utilizationRate: 92,
//     },
//   ]

//   static getLabTests(): LabTest[] {
//     return this.labTests
//   }

//   static getEquipment(): LabEquipment[] {
//     return this.equipment
//   }

//   static updateTestStatus(testId: string, status: LabTest["status"], results?: string): void {
//     const testIndex = this.labTests.findIndex((t) => t.id === testId)
//     if (testIndex !== -1) {
//       this.labTests[testIndex].status = status
//       if (results) {
//         this.labTests[testIndex].results = results
//       }
//       if (status === "Completed") {
//         this.labTests[testIndex].completedDate = new Date().toISOString().split("T")[0]
//       }
//     }
//   }
// }


export interface LabTest {
  id: string
  patientName: string
  patientId: string
  testType: string
  category: "Blood" | "Urine" | "Imaging" | "Pathology" | "Microbiology"
  status: "Pending" | "In Progress" | "Completed" | "Reviewed"
  priority: "Urgent" | "High" | "Normal" | "Low"
  orderedBy: string
  orderedDate: string
  completedDate?: string
  results?: string
  normalRange?: string
}

export interface LabEquipment {
  id: string
  name: string
  type: string
  status: "Available" | "In Use" | "Maintenance" | "Out of Order"
  location: string
  lastMaintenance: string
  nextMaintenance: string
  utilizationRate: number
}

export class LaboratoryDataService {
  private static labTests: LabTest[] = [
    /*
    {
      id: "LAB001",
      patientName: "Alice Johnson",
      patientId: "P001",
      testType: "Complete Blood Count",
      category: "Blood",
      status: "Completed",
      priority: "Normal",
      orderedBy: "Dr. Smith",
      orderedDate: "2024-01-15",
      completedDate: "2024-01-15",
      results: "WBC: 7.2, RBC: 4.5, Hemoglobin: 13.8",
      normalRange: "WBC: 4.0-11.0, RBC: 4.2-5.4, Hgb: 12.0-15.5",
    },
    {
      id: "LAB002",
      patientName: "Bob Wilson",
      patientId: "P002",
      testType: "Chest X-Ray",
      category: "Imaging",
      status: "In Progress",
      priority: "Urgent",
      orderedBy: "Dr. Davis",
      orderedDate: "2024-01-15",
    },
    */
  ]

  private static equipment: LabEquipment[] = [
    /*
    {
      id: "EQ001",
      name: "Hematology Analyzer",
      type: "Blood Analysis",
      status: "Available",
      location: "Lab Room A",
      lastMaintenance: "2024-01-01",
      nextMaintenance: "2024-04-01",
      utilizationRate: 85,
    },
    {
      id: "EQ002",
      name: "X-Ray Machine",
      type: "Imaging",
      status: "In Use",
      location: "Radiology",
      lastMaintenance: "2023-12-15",
      nextMaintenance: "2024-03-15",
      utilizationRate: 92,
    },
    */
  ]

  static getLabTests(): LabTest[] {
    return this.labTests
  }

  static getEquipment(): LabEquipment[] {
    return this.equipment
  }

  static updateTestStatus(testId: string, status: LabTest["status"], results?: string): void {
    const testIndex = this.labTests.findIndex((t) => t.id === testId)
    if (testIndex !== -1) {
      this.labTests[testIndex].status = status
      if (results) {
        this.labTests[testIndex].results = results
      }
      if (status === "Completed") {
        this.labTests[testIndex].completedDate = new Date().toISOString().split("T")[0]
      }
    }
  }
}
