// export interface EmergencyCase {
//   id: string
//   patientName: string
//   age: number
//   gender: "Male" | "Female"
//   condition: string
//   severity: "Critical" | "High" | "Medium" | "Low"
//   arrivalTime: string
//   status: "Incoming" | "In Treatment" | "Stabilized" | "Discharged"
//   assignedDoctor?: string
//   estimatedTime?: string
//   vitals: {
//     bloodPressure: string
//     heartRate: number
//     temperature: number
//     oxygenSaturation: number
//   }
// }

// export interface AmbulanceUnit {
//   id: string
//   vehicleNumber: string
//   status: "Available" | "En Route" | "At Scene" | "Transporting" | "Maintenance"
//   location: string
//   crew: string[]
//   estimatedArrival?: string
//   currentCase?: string
// }

// export class EmergencyDataService {
//   private static emergencyCases: EmergencyCase[] = [
//     {
//       id: "EM001",
//       patientName: "John Smith",
//       age: 45,
//       gender: "Male",
//       condition: "Chest Pain",
//       severity: "Critical",
//       arrivalTime: "14:30",
//       status: "In Treatment",
//       assignedDoctor: "Dr. Sarah Wilson",
//       estimatedTime: "15 mins",
//       vitals: {
//         bloodPressure: "180/110",
//         heartRate: 95,
//         temperature: 98.6,
//         oxygenSaturation: 92,
//       },
//     },
//     {
//       id: "EM002",
//       patientName: "Maria Garcia",
//       age: 32,
//       gender: "Female",
//       condition: "Motor Vehicle Accident",
//       severity: "High",
//       arrivalTime: "14:45",
//       status: "Incoming",
//       estimatedTime: "5 mins",
//       vitals: {
//         bloodPressure: "120/80",
//         heartRate: 110,
//         temperature: 99.2,
//         oxygenSaturation: 95,
//       },
//     },
//   ]

//   private static ambulances: AmbulanceUnit[] = [
//     {
//       id: "AMB001",
//       vehicleNumber: "EMT-101",
//       status: "Transporting",
//       location: "Downtown Area",
//       crew: ["Paramedic Johnson", "EMT Davis"],
//       estimatedArrival: "5 mins",
//       currentCase: "EM002",
//     },
//     {
//       id: "AMB002",
//       vehicleNumber: "EMT-102",
//       status: "Available",
//       location: "Hospital Base",
//       crew: ["Paramedic Smith", "EMT Brown"],
//     },
//   ]

//   static getEmergencyCases(): EmergencyCase[] {
//     return this.emergencyCases
//   }

//   static getAmbulances(): AmbulanceUnit[] {
//     return this.ambulances
//   }

//   static updateCaseStatus(caseId: string, status: EmergencyCase["status"]): void {
//     const caseIndex = this.emergencyCases.findIndex((c) => c.id === caseId)
//     if (caseIndex !== -1) {
//       this.emergencyCases[caseIndex].status = status
//     }
//   }

//   static dispatchAmbulance(ambulanceId: string, location: string): void {
//     const ambulanceIndex = this.ambulances.findIndex((a) => a.id === ambulanceId)
//     if (ambulanceIndex !== -1) {
//       this.ambulances[ambulanceIndex].status = "En Route"
//       this.ambulances[ambulanceIndex].location = location
//     }
//   }
// }

export interface EmergencyCase {
  id: string
  patientName: string
  age: number
  gender: "Male" | "Female"
  condition: string
  severity: "Critical" | "High" | "Medium" | "Low"
  arrivalTime: string
  status: "Incoming" | "In Treatment" | "Stabilized" | "Discharged"
  assignedDoctor?: string
  estimatedTime?: string
  vitals: {
    bloodPressure: string
    heartRate: number
    temperature: number
    oxygenSaturation: number
  }
}

export interface AmbulanceUnit {
  id: string
  vehicleNumber: string
  status: "Available" | "En Route" | "At Scene" | "Transporting" | "Maintenance"
  location: string
  crew: string[]
  estimatedArrival?: string
  currentCase?: string
}

export class EmergencyDataService {
  private static emergencyCases: EmergencyCase[] = [
    /*
    {
      id: "EM001",
      patientName: "John Smith",
      age: 45,
      gender: "Male",
      condition: "Chest Pain",
      severity: "Critical",
      arrivalTime: "14:30",
      status: "In Treatment",
      assignedDoctor: "Dr. Sarah Wilson",
      estimatedTime: "15 mins",
      vitals: {
        bloodPressure: "180/110",
        heartRate: 95,
        temperature: 98.6,
        oxygenSaturation: 92,
      },
    },
    {
      id: "EM002",
      patientName: "Maria Garcia",
      age: 32,
      gender: "Female",
      condition: "Motor Vehicle Accident",
      severity: "High",
      arrivalTime: "14:45",
      status: "Incoming",
      estimatedTime: "5 mins",
      vitals: {
        bloodPressure: "120/80",
        heartRate: 110,
        temperature: 99.2,
        oxygenSaturation: 95,
      },
    },
    */
  ]

  private static ambulances: AmbulanceUnit[] = [
    /*
    {
      id: "AMB001",
      vehicleNumber: "EMT-101",
      status: "Transporting",
      location: "Downtown Area",
      crew: ["Paramedic Johnson", "EMT Davis"],
      estimatedArrival: "5 mins",
      currentCase: "EM002",
    },
    {
      id: "AMB002",
      vehicleNumber: "EMT-102",
      status: "Available",
      location: "Hospital Base",
      crew: ["Paramedic Smith", "EMT Brown"],
    },
    */
  ]

  static getEmergencyCases(): EmergencyCase[] {
    return this.emergencyCases
  }

  static getAmbulances(): AmbulanceUnit[] {
    return this.ambulances
  }

  static updateCaseStatus(caseId: string, status: EmergencyCase["status"]): void {
    const caseIndex = this.emergencyCases.findIndex((c) => c.id === caseId)
    if (caseIndex !== -1) {
      this.emergencyCases[caseIndex].status = status
    }
  }

  static dispatchAmbulance(ambulanceId: string, location: string): void {
    const ambulanceIndex = this.ambulances.findIndex((a) => a.id === ambulanceId)
    if (ambulanceIndex !== -1) {
      this.ambulances[ambulanceIndex].status = "En Route"
      this.ambulances[ambulanceIndex].location = location
    }
  }
}
