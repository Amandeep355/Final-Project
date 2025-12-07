// export interface CityHospitalData {
//   id: string
//   name: string
//   address: string
//   phone: string
//   coordinates: {
//     lat: number
//     lng: number
//   }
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
//   status: "Normal" | "High Load" | "Critical" | "Offline"
//   lastUpdated: string
// }

// export interface EmergencyTransfer {
//   id: string
//   fromHospitalId: string
//   fromHospitalName: string
//   toHospitalId: string
//   toHospitalName: string
//   patientName: string
//   transferReason: string
//   urgencyLevel: "Low" | "Medium" | "High" | "Critical"
//   status: "Requested" | "Approved" | "In Transit" | "Completed" | "Cancelled"
//   requestedAt: string
//   estimatedArrival?: string
//   distance: number // in km
//   estimatedTime: number // in minutes
// }

// export interface CityAnalytics {
//   totalHospitals: number
//   totalBeds: number
//   totalAvailableBeds: number
//   cityOccupancyRate: number
//   totalOpdCapacity: number
//   currentOpdLoad: number
//   cityOpdUtilization: number
//   averageCityWaitTime: number
//   hospitalsAtCapacity: number
//   criticalAlerts: number
//   activeTransfers: number
// }

// export interface OccupancyTrend {
//   date: string
//   totalBeds: number
//   occupiedBeds: number
//   occupancyRate: number
//   opdLoad: number
//   opdUtilization: number
// }

// export interface DepartmentLoad {
//   department: string
//   totalCapacity: number
//   currentLoad: number
//   utilization: number
//   averageWaitTime: number
// }

// // Mock city hospital data
// export const mockCityHospitals: CityHospitalData[] = [
//   {
//     id: "h1",
//     name: "City General Hospital",
//     address: "123 Main St, Downtown",
//     phone: "+1-555-0101",
//     coordinates: { lat: 40.7128, lng: -74.006 },
//     totalBeds: 200,
//     availableBeds: 45,
//     occupancyRate: 77.5,
//     icuBeds: 20,
//     availableIcuBeds: 3,
//     icuOccupancyRate: 85.0,
//     emergencyBeds: 15,
//     availableEmergencyBeds: 8,
//     emergencyOccupancyRate: 46.7,
//     currentOpdLoad: 85,
//     maxOpdCapacity: 120,
//     opdUtilization: 70.8,
//     averageWaitTime: 35,
//     status: "Normal",
//     lastUpdated: "2024-01-20T14:30:00",
//   },
//   {
//     id: "h2",
//     name: "Metro Medical Center",
//     address: "456 Health Ave, Midtown",
//     phone: "+1-555-0102",
//     coordinates: { lat: 40.7589, lng: -73.9851 },
//     totalBeds: 150,
//     availableBeds: 18,
//     occupancyRate: 88.0,
//     icuBeds: 15,
//     availableIcuBeds: 2,
//     icuOccupancyRate: 86.7,
//     emergencyBeds: 12,
//     availableEmergencyBeds: 4,
//     emergencyOccupancyRate: 66.7,
//     currentOpdLoad: 92,
//     maxOpdCapacity: 100,
//     opdUtilization: 92.0,
//     averageWaitTime: 48,
//     status: "High Load",
//     lastUpdated: "2024-01-20T14:28:00",
//   },
//   {
//     id: "h3",
//     name: "Regional Specialty Hospital",
//     address: "789 Care Blvd, Uptown",
//     phone: "+1-555-0103",
//     coordinates: { lat: 40.7831, lng: -73.9712 },
//     totalBeds: 300,
//     availableBeds: 78,
//     occupancyRate: 74.0,
//     icuBeds: 25,
//     availableIcuBeds: 7,
//     icuOccupancyRate: 72.0,
//     emergencyBeds: 20,
//     availableEmergencyBeds: 12,
//     emergencyOccupancyRate: 40.0,
//     currentOpdLoad: 142,
//     maxOpdCapacity: 180,
//     opdUtilization: 78.9,
//     averageWaitTime: 28,
//     status: "Normal",
//     lastUpdated: "2024-01-20T14:32:00",
//   },
//   {
//     id: "h4",
//     name: "Emergency Care Center",
//     address: "321 Emergency Rd, Southside",
//     phone: "+1-555-0104",
//     coordinates: { lat: 40.6892, lng: -74.0445 },
//     totalBeds: 100,
//     availableBeds: 5,
//     occupancyRate: 95.0,
//     icuBeds: 10,
//     availableIcuBeds: 0,
//     icuOccupancyRate: 100.0,
//     emergencyBeds: 25,
//     availableEmergencyBeds: 2,
//     emergencyOccupancyRate: 92.0,
//     currentOpdLoad: 78,
//     maxOpdCapacity: 80,
//     opdUtilization: 97.5,
//     averageWaitTime: 65,
//     status: "Critical",
//     lastUpdated: "2024-01-20T14:25:00",
//   },
// ]

// export const mockEmergencyTransfers: EmergencyTransfer[] = [
//   {
//     id: "transfer1",
//     fromHospitalId: "h4",
//     fromHospitalName: "Emergency Care Center",
//     toHospitalId: "h3",
//     toHospitalName: "Regional Specialty Hospital",
//     patientName: "John Emergency",
//     transferReason: "ICU bed required - cardiac emergency",
//     urgencyLevel: "Critical",
//     status: "In Transit",
//     requestedAt: "2024-01-20T13:45:00",
//     estimatedArrival: "2024-01-20T14:15:00",
//     distance: 8.5,
//     estimatedTime: 25,
//   },
//   {
//     id: "transfer2",
//     fromHospitalId: "h2",
//     fromHospitalName: "Metro Medical Center",
//     toHospitalId: "h1",
//     toHospitalName: "City General Hospital",
//     patientName: "Sarah Transfer",
//     transferReason: "Specialized cardiac surgery required",
//     urgencyLevel: "High",
//     status: "Approved",
//     requestedAt: "2024-01-20T14:00:00",
//     distance: 5.2,
//     estimatedTime: 18,
//   },
//   {
//     id: "transfer3",
//     fromHospitalId: "h1",
//     fromHospitalName: "City General Hospital",
//     toHospitalId: "h3",
//     toHospitalName: "Regional Specialty Hospital",
//     patientName: "Mike Routine",
//     transferReason: "Bed availability for extended care",
//     urgencyLevel: "Medium",
//     status: "Requested",
//     requestedAt: "2024-01-20T14:20:00",
//     distance: 12.3,
//     estimatedTime: 35,
//   },
// ]

// export const mockOccupancyTrends: OccupancyTrend[] = [
//   { date: "2024-01-14", totalBeds: 750, occupiedBeds: 580, occupancyRate: 77.3, opdLoad: 320, opdUtilization: 71.1 },
//   { date: "2024-01-15", totalBeds: 750, occupiedBeds: 595, occupancyRate: 79.3, opdLoad: 335, opdUtilization: 74.4 },
//   { date: "2024-01-16", totalBeds: 750, occupiedBeds: 612, occupancyRate: 81.6, opdLoad: 298, opdUtilization: 66.2 },
//   { date: "2024-01-17", totalBeds: 750, occupiedBeds: 625, occupancyRate: 83.3, opdLoad: 342, opdUtilization: 76.0 },
//   { date: "2024-01-18", totalBeds: 750, occupiedBeds: 608, occupancyRate: 81.1, opdLoad: 356, opdUtilization: 79.1 },
//   { date: "2024-01-19", totalBeds: 750, occupiedBeds: 618, occupancyRate: 82.4, opdLoad: 378, opdUtilization: 84.0 },
//   { date: "2024-01-20", totalBeds: 750, occupiedBeds: 604, occupancyRate: 80.5, opdLoad: 397, opdUtilization: 88.2 },
// ]

// export const mockDepartmentLoads: DepartmentLoad[] = [
//   { department: "Emergency", totalCapacity: 72, currentLoad: 58, utilization: 80.6, averageWaitTime: 42 },
//   { department: "Cardiology", totalCapacity: 45, currentLoad: 38, utilization: 84.4, averageWaitTime: 35 },
//   { department: "Orthopedics", totalCapacity: 32, currentLoad: 24, utilization: 75.0, averageWaitTime: 28 },
//   { department: "Pediatrics", totalCapacity: 28, currentLoad: 22, utilization: 78.6, averageWaitTime: 25 },
//   { department: "Neurology", totalCapacity: 25, currentLoad: 19, utilization: 76.0, averageWaitTime: 38 },
//   { department: "General Medicine", totalCapacity: 85, currentLoad: 72, utilization: 84.7, averageWaitTime: 32 },
// ]

// export class CityDataService {
//   static getCityHospitals(): CityHospitalData[] {
//     return mockCityHospitals
//   }

//   static getEmergencyTransfers(): EmergencyTransfer[] {
//     return mockEmergencyTransfers.sort((a, b) => new Date(b.requestedAt).getTime() - new Date(a.requestedAt).getTime())
//   }

//   static getCityAnalytics(): CityAnalytics {
//     const hospitals = this.getCityHospitals()
//     const totalHospitals = hospitals.length
//     const totalBeds = hospitals.reduce((sum, h) => sum + h.totalBeds, 0)
//     const totalAvailableBeds = hospitals.reduce((sum, h) => sum + h.availableBeds, 0)
//     const totalOccupiedBeds = totalBeds - totalAvailableBeds
//     const cityOccupancyRate = (totalOccupiedBeds / totalBeds) * 100

//     const totalOpdCapacity = hospitals.reduce((sum, h) => sum + h.maxOpdCapacity, 0)
//     const currentOpdLoad = hospitals.reduce((sum, h) => sum + h.currentOpdLoad, 0)
//     const cityOpdUtilization = (currentOpdLoad / totalOpdCapacity) * 100

//     const averageCityWaitTime = hospitals.reduce((sum, h) => sum + h.averageWaitTime, 0) / hospitals.length

//     const hospitalsAtCapacity = hospitals.filter((h) => h.occupancyRate >= 90).length
//     const criticalAlerts =
//       hospitals.filter((h) => h.status === "Critical").length + hospitals.filter((h) => h.occupancyRate >= 95).length
//     const activeTransfers = mockEmergencyTransfers.filter(
//       (t) => t.status === "In Transit" || t.status === "Approved",
//     ).length

//     return {
//       totalHospitals,
//       totalBeds,
//       totalAvailableBeds,
//       cityOccupancyRate: Math.round(cityOccupancyRate * 10) / 10,
//       totalOpdCapacity,
//       currentOpdLoad,
//       cityOpdUtilization: Math.round(cityOpdUtilization * 10) / 10,
//       averageCityWaitTime: Math.round(averageCityWaitTime),
//       hospitalsAtCapacity,
//       criticalAlerts,
//       activeTransfers,
//     }
//   }

//   static getOccupancyTrends(): OccupancyTrend[] {
//     return mockOccupancyTrends
//   }

//   static getDepartmentLoads(): DepartmentLoad[] {
//     return mockDepartmentLoads.sort((a, b) => b.utilization - a.utilization)
//   }

//   static getRecommendedHospital(
//     urgencyLevel: EmergencyTransfer["urgencyLevel"],
//     requiredBedType: "General" | "ICU" | "Emergency" = "General",
//   ): CityHospitalData | null {
//     const hospitals = this.getCityHospitals().filter((h) => h.status !== "Offline")

//     let availableHospitals: CityHospitalData[] = []

//     switch (requiredBedType) {
//       case "ICU":
//         availableHospitals = hospitals.filter((h) => h.availableIcuBeds > 0)
//         break
//       case "Emergency":
//         availableHospitals = hospitals.filter((h) => h.availableEmergencyBeds > 0)
//         break
//       default:
//         availableHospitals = hospitals.filter((h) => h.availableBeds > 0)
//     }

//     if (availableHospitals.length === 0) return null

//     // For critical cases, prioritize hospitals with lower occupancy rates
//     if (urgencyLevel === "Critical") {
//       return availableHospitals.sort((a, b) => a.occupancyRate - b.occupancyRate)[0]
//     }

//     // For other cases, balance availability and wait times
//     return availableHospitals.sort((a, b) => {
//       const scoreA = a.occupancyRate * 0.6 + a.averageWaitTime * 0.4
//       const scoreB = b.occupancyRate * 0.6 + b.averageWaitTime * 0.4
//       return scoreA - scoreB
//     })[0]
//   }

//   static updateTransferStatus(transferId: string, status: EmergencyTransfer["status"]): void {
//     const transfer = mockEmergencyTransfers.find((t) => t.id === transferId)
//     if (transfer) {
//       transfer.status = status
//     }
//   }
// }


export interface CityHospitalData {
  id: string
  name: string
  address: string
  phone: string
  coordinates: {
    lat: number
    lng: number
  }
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
  status: "Normal" | "High Load" | "Critical" | "Offline"
  lastUpdated: string
}

export interface EmergencyTransfer {
  id: string
  fromHospitalId: string
  fromHospitalName: string
  toHospitalId: string
  toHospitalName: string
  patientName: string
  transferReason: string
  urgencyLevel: "Low" | "Medium" | "High" | "Critical"
  status: "Requested" | "Approved" | "In Transit" | "Completed" | "Cancelled"
  requestedAt: string
  estimatedArrival?: string
  distance: number
  estimatedTime: number
}

export interface CityAnalytics {
  totalHospitals: number
  totalBeds: number
  totalAvailableBeds: number
  cityOccupancyRate: number
  totalOpdCapacity: number
  currentOpdLoad: number
  cityOpdUtilization: number
  averageCityWaitTime: number
  hospitalsAtCapacity: number
  criticalAlerts: number
  activeTransfers: number
}

export interface OccupancyTrend {
  date: string
  totalBeds: number
  occupiedBeds: number
  occupancyRate: number
  opdLoad: number
  opdUtilization: number
}

export interface DepartmentLoad {
  department: string
  totalCapacity: number
  currentLoad: number
  utilization: number
  averageWaitTime: number
}

// Mock city hospital data
export const mockCityHospitals: CityHospitalData[] = [
  /*
  {
    id: "h1",
    name: "City General Hospital",
    address: "123 Main St, Downtown",
    phone: "+1-555-0101",
    coordinates: { lat: 40.7128, lng: -74.006 },
    totalBeds: 200,
    availableBeds: 45,
    occupancyRate: 77.5,
    icuBeds: 20,
    availableIcuBeds: 3,
    icuOccupancyRate: 85.0,
    emergencyBeds: 15,
    availableEmergencyBeds: 8,
    emergencyOccupancyRate: 46.7,
    currentOpdLoad: 85,
    maxOpdCapacity: 120,
    opdUtilization: 70.8,
    averageWaitTime: 35,
    status: "Normal",
    lastUpdated: "2024-01-20T14:30:00",
  },
  {
    id: "h2",
    name: "Metro Medical Center",
    address: "456 Health Ave, Midtown",
    phone: "+1-555-0102",
    coordinates: { lat: 40.7589, lng: -73.9851 },
    totalBeds: 150,
    availableBeds: 18,
    occupancyRate: 88.0,
    icuBeds: 15,
    availableIcuBeds: 2,
    icuOccupancyRate: 86.7,
    emergencyBeds: 12,
    availableEmergencyBeds: 4,
    emergencyOccupancyRate: 66.7,
    currentOpdLoad: 92,
    maxOpdCapacity: 100,
    opdUtilization: 92.0,
    averageWaitTime: 48,
    status: "High Load",
    lastUpdated: "2024-01-20T14:28:00",
  },
  {
    id: "h3",
    name: "Regional Specialty Hospital",
    address: "789 Care Blvd, Uptown",
    phone: "+1-555-0103",
    coordinates: { lat: 40.7831, lng: -73.9712 },
    totalBeds: 300,
    availableBeds: 78,
    occupancyRate: 74.0,
    icuBeds: 25,
    availableIcuBeds: 7,
    icuOccupancyRate: 72.0,
    emergencyBeds: 20,
    availableEmergencyBeds: 12,
    emergencyOccupancyRate: 40.0,
    currentOpdLoad: 142,
    maxOpdCapacity: 180,
    opdUtilization: 78.9,
    averageWaitTime: 28,
    status: "Normal",
    lastUpdated: "2024-01-20T14:32:00",
  },
  {
    id: "h4",
    name: "Emergency Care Center",
    address: "321 Emergency Rd, Southside",
    phone: "+1-555-0104",
    coordinates: { lat: 40.6892, lng: -74.0445 },
    totalBeds: 100,
    availableBeds: 5,
    occupancyRate: 95.0,
    icuBeds: 10,
    availableIcuBeds: 0,
    icuOccupancyRate: 100.0,
    emergencyBeds: 25,
    availableEmergencyBeds: 2,
    emergencyOccupancyRate: 92.0,
    currentOpdLoad: 78,
    maxOpdCapacity: 80,
    opdUtilization: 97.5,
    averageWaitTime: 65,
    status: "Critical",
    lastUpdated: "2024-01-20T14:25:00",
  },
  */
]

export const mockEmergencyTransfers: EmergencyTransfer[] = [
  /*
  {
    id: "transfer1",
    fromHospitalId: "h4",
    fromHospitalName: "Emergency Care Center",
    toHospitalId: "h3",
    toHospitalName: "Regional Specialty Hospital",
    patientName: "John Emergency",
    transferReason: "ICU bed required - cardiac emergency",
    urgencyLevel: "Critical",
    status: "In Transit",
    requestedAt: "2024-01-20T13:45:00",
    estimatedArrival: "2024-01-20T14:15:00",
    distance: 8.5,
    estimatedTime: 25,
  },
  {
    id: "transfer2",
    fromHospitalId: "h2",
    fromHospitalName: "Metro Medical Center",
    toHospitalId: "h1",
    toHospitalName: "City General Hospital",
    patientName: "Sarah Transfer",
    transferReason: "Specialized cardiac surgery required",
    urgencyLevel: "High",
    status: "Approved",
    requestedAt: "2024-01-20T14:00:00",
    distance: 5.2,
    estimatedTime: 18,
  },
  {
    id: "transfer3",
    fromHospitalId: "h1",
    fromHospitalName: "City General Hospital",
    toHospitalId: "h3",
    toHospitalName: "Regional Specialty Hospital",
    patientName: "Mike Routine",
    transferReason: "Bed availability for extended care",
    urgencyLevel: "Medium",
    status: "Requested",
    requestedAt: "2024-01-20T14:20:00",
    distance: 12.3,
    estimatedTime: 35,
  },
  */
]

export const mockOccupancyTrends: OccupancyTrend[] = [
  /*
  { date: "2024-01-14", totalBeds: 750, occupiedBeds: 580, occupancyRate: 77.3, opdLoad: 320, opdUtilization: 71.1 },
  { date: "2024-01-15", totalBeds: 750, occupiedBeds: 595, occupancyRate: 79.3, opdLoad: 335, opdUtilization: 74.4 },
  { date: "2024-01-16", totalBeds: 750, occupiedBeds: 612, occupancyRate: 81.6, opdLoad: 298, opdUtilization: 66.2 },
  { date: "2024-01-17", totalBeds: 750, occupiedBeds: 625, occupancyRate: 83.3, opdLoad: 342, opdUtilization: 76.0 },
  { date: "2024-01-18", totalBeds: 750, occupiedBeds: 608, occupancyRate: 81.1, opdLoad: 356, opdUtilization: 79.1 },
  { date: "2024-01-19", totalBeds: 750, occupiedBeds: 618, occupancyRate: 82.4, opdLoad: 378, opdUtilization: 84.0 },
  { date: "2024-01-20", totalBeds: 750, occupiedBeds: 604, occupancyRate: 80.5, opdLoad: 397, opdUtilization: 88.2 },
  */
]

export const mockDepartmentLoads: DepartmentLoad[] = [
  /*
  { department: "Emergency", totalCapacity: 72, currentLoad: 58, utilization: 80.6, averageWaitTime: 42 },
  { department: "Cardiology", totalCapacity: 45, currentLoad: 38, utilization: 84.4, averageWaitTime: 35 },
  { department: "Orthopedics", totalCapacity: 32, currentLoad: 24, utilization: 75.0, averageWaitTime: 28 },
  { department: "Pediatrics", totalCapacity: 28, currentLoad: 22, utilization: 78.6, averageWaitTime: 25 },
  { department: "Neurology", totalCapacity: 25, currentLoad: 19, utilization: 76.0, averageWaitTime: 38 },
  { department: "General Medicine", totalCapacity: 85, currentLoad: 72, utilization: 84.7, averageWaitTime: 32 },
  */
]

export class CityDataService {
  static getCityHospitals(): CityHospitalData[] {
    return mockCityHospitals
  }

  static getEmergencyTransfers(): EmergencyTransfer[] {
    return mockEmergencyTransfers.sort((a, b) => new Date(b.requestedAt).getTime() - new Date(a.requestedAt).getTime())
  }

  static getCityAnalytics(): CityAnalytics {
    const hospitals = this.getCityHospitals()
    const totalHospitals = hospitals.length
    const totalBeds = hospitals.reduce((sum, h) => sum + h.totalBeds, 0)
    const totalAvailableBeds = hospitals.reduce((sum, h) => sum + h.availableBeds, 0)
    const totalOccupiedBeds = totalBeds - totalAvailableBeds
    const cityOccupancyRate = (totalOccupiedBeds / totalBeds) * 100

    const totalOpdCapacity = hospitals.reduce((sum, h) => sum + h.maxOpdCapacity, 0)
    const currentOpdLoad = hospitals.reduce((sum, h) => sum + h.currentOpdLoad, 0)
    const cityOpdUtilization = (currentOpdLoad / totalOpdCapacity) * 100

    const averageCityWaitTime = hospitals.reduce((sum, h) => sum + h.averageWaitTime, 0) / hospitals.length

    const hospitalsAtCapacity = hospitals.filter((h) => h.occupancyRate >= 90).length
    const criticalAlerts =
      hospitals.filter((h) => h.status === "Critical").length + hospitals.filter((h) => h.occupancyRate >= 95).length
    const activeTransfers = mockEmergencyTransfers.filter(
      (t) => t.status === "In Transit" || t.status === "Approved",
    ).length

    return {
      totalHospitals,
      totalBeds,
      totalAvailableBeds,
      cityOccupancyRate: Math.round(cityOccupancyRate * 10) / 10,
      totalOpdCapacity,
      currentOpdLoad,
      cityOpdUtilization: Math.round(cityOpdUtilization * 10) / 10,
      averageCityWaitTime: Math.round(averageCityWaitTime),
      hospitalsAtCapacity,
      criticalAlerts,
      activeTransfers,
    }
  }

  static getOccupancyTrends(): OccupancyTrend[] {
    return mockOccupancyTrends
  }

  static getDepartmentLoads(): DepartmentLoad[] {
    return mockDepartmentLoads.sort((a, b) => b.utilization - a.utilization)
  }

  static getRecommendedHospital(
    urgencyLevel: EmergencyTransfer["urgencyLevel"],
    requiredBedType: "General" | "ICU" | "Emergency" = "General",
  ): CityHospitalData | null {
    const hospitals = this.getCityHospitals().filter((h) => h.status !== "Offline")

    let availableHospitals: CityHospitalData[] = []

    switch (requiredBedType) {
      case "ICU":
        availableHospitals = hospitals.filter((h) => h.availableIcuBeds > 0)
        break
      case "Emergency":
        availableHospitals = hospitals.filter((h) => h.availableEmergencyBeds > 0)
        break
      default:
        availableHospitals = hospitals.filter((h) => h.availableBeds > 0)
    }

    if (availableHospitals.length === 0) return null

    if (urgencyLevel === "Critical") {
      return availableHospitals.sort((a, b) => a.occupancyRate - b.occupancyRate)[0]
    }

    return availableHospitals.sort((a, b) => {
      const scoreA = a.occupancyRate * 0.6 + a.averageWaitTime * 0.4
      const scoreB = b.occupancyRate * 0.6 + b.averageWaitTime * 0.4
      return scoreA - scoreB
    })[0]
  }

  static updateTransferStatus(transferId: string, status: EmergencyTransfer["status"]): void {
    const transfer = mockEmergencyTransfers.find((t) => t.id === transferId)
    if (transfer) {
      transfer.status = status
    }
  }
}
