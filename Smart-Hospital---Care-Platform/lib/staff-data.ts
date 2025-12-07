// export interface StaffMember {
//   id: string
//   name: string
//   role: "Doctor" | "Nurse" | "Technician" | "Administrator" | "Support"
//   department: string
//   specialization?: string
//   status: "On Duty" | "Off Duty" | "On Leave" | "Emergency Call"
//   shift: "Morning" | "Evening" | "Night"
//   contactNumber: string
//   email: string
//   experience: number
//   certifications: string[]
// }

// export interface Schedule {
//   id: string
//   staffId: string
//   staffName: string
//   date: string
//   shift: "Morning" | "Evening" | "Night"
//   department: string
//   status: "Scheduled" | "Completed" | "Absent" | "Overtime"
//   startTime: string
//   endTime: string
// }

// export interface Equipment {
//   id: string
//   name: string
//   type: "Medical" | "Diagnostic" | "Surgical" | "Life Support" | "Monitoring"
//   model: string
//   manufacturer: string
//   status: "Available" | "In Use" | "Maintenance" | "Out of Order" | "Calibration"
//   location: string
//   lastMaintenance: string
//   nextMaintenance: string
//   purchaseDate: string
//   warrantyExpiry: string
//   cost: number
// }

// export class StaffDataService {
//   private static staff: StaffMember[] = [
//     {
//       id: "ST001",
//       name: "Dr. Sarah Wilson",
//       role: "Doctor",
//       department: "Cardiology",
//       specialization: "Interventional Cardiology",
//       status: "On Duty",
//       shift: "Morning",
//       contactNumber: "+1-555-0101",
//       email: "sarah.wilson@hospital.com",
//       experience: 12,
//       certifications: ["Board Certified Cardiologist", "ACLS", "BLS"],
//     },
//     {
//       id: "ST002",
//       name: "Nurse Jennifer Davis",
//       role: "Nurse",
//       department: "Emergency",
//       status: "On Duty",
//       shift: "Night",
//       contactNumber: "+1-555-0102",
//       email: "jennifer.davis@hospital.com",
//       experience: 8,
//       certifications: ["RN", "ACLS", "PALS", "Trauma Nursing"],
//     },
//     {
//       id: "ST003",
//       name: "Dr. Michael Chen",
//       role: "Doctor",
//       department: "Emergency",
//       specialization: "Emergency Medicine",
//       status: "Off Duty",
//       shift: "Evening",
//       contactNumber: "+1-555-0103",
//       email: "michael.chen@hospital.com",
//       experience: 15,
//       certifications: ["Board Certified Emergency Medicine", "ATLS", "ACLS"],
//     },
//   ]

//   private static schedules: Schedule[] = [
//     {
//       id: "SCH001",
//       staffId: "ST001",
//       staffName: "Dr. Sarah Wilson",
//       date: "2024-01-15",
//       shift: "Morning",
//       department: "Cardiology",
//       status: "Scheduled",
//       startTime: "08:00",
//       endTime: "16:00",
//     },
//     {
//       id: "SCH002",
//       staffId: "ST002",
//       staffName: "Nurse Jennifer Davis",
//       date: "2024-01-15",
//       shift: "Night",
//       department: "Emergency",
//       status: "Scheduled",
//       startTime: "20:00",
//       endTime: "08:00",
//     },
//   ]

//   private static equipment: Equipment[] = [
//     {
//       id: "EQ001",
//       name: "MRI Scanner",
//       type: "Diagnostic",
//       model: "Siemens MAGNETOM",
//       manufacturer: "Siemens",
//       status: "Available",
//       location: "Radiology Wing",
//       lastMaintenance: "2024-01-01",
//       nextMaintenance: "2024-04-01",
//       purchaseDate: "2020-03-15",
//       warrantyExpiry: "2025-03-15",
//       cost: 2500000,
//     },
//     {
//       id: "EQ002",
//       name: "Ventilator",
//       type: "Life Support",
//       model: "Hamilton G5",
//       manufacturer: "Hamilton Medical",
//       status: "In Use",
//       location: "ICU Room 3",
//       lastMaintenance: "2023-12-15",
//       nextMaintenance: "2024-03-15",
//       purchaseDate: "2021-06-10",
//       warrantyExpiry: "2024-06-10",
//       cost: 45000,
//     },
//   ]

//   static getStaff(): StaffMember[] {
//     return this.staff
//   }

//   static getSchedules(): Schedule[] {
//     return this.schedules
//   }

//   static getEquipment(): Equipment[] {
//     return this.equipment
//   }

//   static getStaffByDepartment(department: string): StaffMember[] {
//     return this.staff.filter((member) => member.department === department)
//   }

//   static getOnDutyStaff(): StaffMember[] {
//     return this.staff.filter((member) => member.status === "On Duty")
//   }

//   static updateStaffStatus(staffId: string, status: StaffMember["status"]): void {
//     const staffIndex = this.staff.findIndex((member) => member.id === staffId)
//     if (staffIndex !== -1) {
//       this.staff[staffIndex].status = status
//     }
//   }

//   static updateEquipmentStatus(equipmentId: string, status: Equipment["status"]): void {
//     const equipmentIndex = this.equipment.findIndex((item) => item.id === equipmentId)
//     if (equipmentIndex !== -1) {
//       this.equipment[equipmentIndex].status = status
//     }
//   }
// }


export interface StaffMember {
  id: string
  name: string
  role: "Doctor" | "Nurse" | "Technician" | "Administrator" | "Support"
  department: string
  specialization?: string
  status: "On Duty" | "Off Duty" | "On Leave" | "Emergency Call"
  shift: "Morning" | "Evening" | "Night"
  contactNumber: string
  email: string
  experience: number
  certifications: string[]
}

export interface Schedule {
  id: string
  staffId: string
  staffName: string
  date: string
  shift: "Morning" | "Evening" | "Night"
  department: string
  status: "Scheduled" | "Completed" | "Absent" | "Overtime"
  startTime: string
  endTime: string
}

export interface Equipment {
  id: string
  name: string
  type: "Medical" | "Diagnostic" | "Surgical" | "Life Support" | "Monitoring"
  model: string
  manufacturer: string
  status: "Available" | "In Use" | "Maintenance" | "Out of Order" | "Calibration"
  location: string
  lastMaintenance: string
  nextMaintenance: string
  purchaseDate: string
  warrantyExpiry: string
  cost: number
}

export class StaffDataService {
  private static staff: StaffMember[] = [
    /*
    {
      id: "ST001",
      name: "Dr. Sarah Wilson",
      role: "Doctor",
      department: "Cardiology",
      specialization: "Interventional Cardiology",
      status: "On Duty",
      shift: "Morning",
      contactNumber: "+1-555-0101",
      email: "sarah.wilson@hospital.com",
      experience: 12,
      certifications: ["Board Certified Cardiologist", "ACLS", "BLS"],
    },
    {
      id: "ST002",
      name: "Nurse Jennifer Davis",
      role: "Nurse",
      department: "Emergency",
      status: "On Duty",
      shift: "Night",
      contactNumber: "+1-555-0102",
      email: "jennifer.davis@hospital.com",
      experience: 8,
      certifications: ["RN", "ACLS", "PALS", "Trauma Nursing"],
    },
    {
      id: "ST003",
      name: "Dr. Michael Chen",
      role: "Doctor",
      department: "Emergency",
      specialization: "Emergency Medicine",
      status: "Off Duty",
      shift: "Evening",
      contactNumber: "+1-555-0103",
      email: "michael.chen@hospital.com",
      experience: 15,
      certifications: ["Board Certified Emergency Medicine", "ATLS", "ACLS"],
    },
    */
  ]

  private static schedules: Schedule[] = [
    /*
    {
      id: "SCH001",
      staffId: "ST001",
      staffName: "Dr. Sarah Wilson",
      date: "2024-01-15",
      shift: "Morning",
      department: "Cardiology",
      status: "Scheduled",
      startTime: "08:00",
      endTime: "16:00",
    },
    {
      id: "SCH002",
      staffId: "ST002",
      staffName: "Nurse Jennifer Davis",
      date: "2024-01-15",
      shift: "Night",
      department: "Emergency",
      status: "Scheduled",
      startTime: "20:00",
      endTime: "08:00",
    },
    */
  ]

  private static equipment: Equipment[] = [
    /*
    {
      id: "EQ001",
      name: "MRI Scanner",
      type: "Diagnostic",
      model: "Siemens MAGNETOM",
      manufacturer: "Siemens",
      status: "Available",
      location: "Radiology Wing",
      lastMaintenance: "2024-01-01",
      nextMaintenance: "2024-04-01",
      purchaseDate: "2020-03-15",
      warrantyExpiry: "2025-03-15",
      cost: 2500000,
    },
    {
      id: "EQ002",
      name: "Ventilator",
      type: "Life Support",
      model: "Hamilton G5",
      manufacturer: "Hamilton Medical",
      status: "In Use",
      location: "ICU Room 3",
      lastMaintenance: "2023-12-15",
      nextMaintenance: "2024-03-15",
      purchaseDate: "2021-06-10",
      warrantyExpiry: "2024-06-10",
      cost: 45000,
    },
    */
  ]

  static getStaff(): StaffMember[] {
    return this.staff
  }

  static getSchedules(): Schedule[] {
    return this.schedules
  }

  static getEquipment(): Equipment[] {
    return this.equipment
  }

  static getStaffByDepartment(department: string): StaffMember[] {
    return this.staff.filter((member) => member.department === department)
  }

  static getOnDutyStaff(): StaffMember[] {
    return this.staff.filter((member) => member.status === "On Duty")
  }

  static updateStaffStatus(staffId: string, status: StaffMember["status"]): void {
    const staffIndex = this.staff.findIndex((member) => member.id === staffId)
    if (staffIndex !== -1) {
      this.staff[staffIndex].status = status
    }
  }

  static updateEquipmentStatus(equipmentId: string, status: Equipment["status"]): void {
    const equipmentIndex = this.equipment.findIndex((item) => item.id === equipmentId)
    if (equipmentIndex !== -1) {
      this.equipment[equipmentIndex].status = status
    }
  }
}
