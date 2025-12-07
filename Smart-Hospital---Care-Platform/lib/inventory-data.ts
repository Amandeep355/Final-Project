// export interface InventoryItem {
//   id: string
//   name: string
//   category: "Medicine" | "Equipment" | "Supplies" | "Consumables"
//   description: string
//   currentStock: number
//   minStockLevel: number
//   maxStockLevel: number
//   unit: string
//   unitCost: number
//   supplier: string
//   expiryDate?: string
//   batchNumber?: string
//   lastRestockedDate: string
//   isActive: boolean
//   location: string
//   usageRate: number // items used per day on average
// }

// export interface StockTransaction {
//   id: string
//   inventoryId: string
//   itemName: string
//   transactionType: "IN" | "OUT" | "ADJUSTMENT"
//   quantity: number
//   referenceType: "admission" | "appointment" | "manual" | "purchase"
//   referenceId?: string
//   notes: string
//   performedBy: string
//   transactionDate: string
// }

// export interface StockAlert {
//   id: string
//   inventoryId: string
//   itemName: string
//   alertType: "LOW_STOCK" | "EXPIRED" | "EXPIRING_SOON"
//   message: string
//   severity: "Low" | "Medium" | "High" | "Critical"
//   createdDate: string
//   isResolved: boolean
// }

// // Mock inventory data
// export const mockInventory: InventoryItem[] = [
//   {
//     id: "inv1",
//     name: "Paracetamol 500mg",
//     category: "Medicine",
//     description: "Pain relief and fever reduction medication",
//     currentStock: 150,
//     minStockLevel: 100,
//     maxStockLevel: 500,
//     unit: "tablets",
//     unitCost: 0.5,
//     supplier: "PharmaCorp Ltd",
//     expiryDate: "2024-12-31",
//     batchNumber: "PC2024001",
//     lastRestockedDate: "2024-01-10",
//     isActive: true,
//     location: "Pharmacy - Shelf A1",
//     usageRate: 25,
//   },
//   {
//     id: "inv2",
//     name: "Surgical Masks",
//     category: "Supplies",
//     description: "Disposable surgical face masks",
//     currentStock: 45,
//     minStockLevel: 100,
//     maxStockLevel: 1000,
//     unit: "pieces",
//     unitCost: 0.25,
//     supplier: "MedSupply Inc",
//     lastRestockedDate: "2024-01-08",
//     isActive: true,
//     location: "Supply Room - Bin B2",
//     usageRate: 50,
//   },
//   {
//     id: "inv3",
//     name: "Blood Pressure Monitor",
//     category: "Equipment",
//     description: "Digital blood pressure monitoring device",
//     currentStock: 8,
//     minStockLevel: 5,
//     maxStockLevel: 15,
//     unit: "units",
//     unitCost: 150.0,
//     supplier: "MedTech Solutions",
//     lastRestockedDate: "2024-01-05",
//     isActive: true,
//     location: "Equipment Room - Rack C1",
//     usageRate: 0.5,
//   },
//   {
//     id: "inv4",
//     name: "Insulin Injection",
//     category: "Medicine",
//     description: "Diabetes medication - rapid acting",
//     currentStock: 25,
//     minStockLevel: 50,
//     maxStockLevel: 200,
//     unit: "vials",
//     unitCost: 45.0,
//     supplier: "DiabetesCare Ltd",
//     expiryDate: "2024-06-30",
//     batchNumber: "DC2024002",
//     lastRestockedDate: "2024-01-12",
//     isActive: true,
//     location: "Pharmacy - Refrigerator R1",
//     usageRate: 8,
//   },
//   {
//     id: "inv5",
//     name: "Disposable Syringes",
//     category: "Consumables",
//     description: "Single-use sterile syringes 5ml",
//     currentStock: 200,
//     minStockLevel: 300,
//     maxStockLevel: 1500,
//     unit: "pieces",
//     unitCost: 0.15,
//     supplier: "MedSupply Inc",
//     lastRestockedDate: "2024-01-15",
//     isActive: true,
//     location: "Supply Room - Drawer D3",
//     usageRate: 75,
//   },
//   {
//     id: "inv6",
//     name: "Antibiotics - Amoxicillin",
//     category: "Medicine",
//     description: "Broad spectrum antibiotic capsules",
//     currentStock: 80,
//     minStockLevel: 60,
//     maxStockLevel: 300,
//     unit: "capsules",
//     unitCost: 1.2,
//     supplier: "PharmaCorp Ltd",
//     expiryDate: "2024-03-15",
//     batchNumber: "PC2024003",
//     lastRestockedDate: "2024-01-18",
//     isActive: true,
//     location: "Pharmacy - Shelf A3",
//     usageRate: 15,
//   },
// ]

// export const mockStockTransactions: StockTransaction[] = [
//   {
//     id: "txn1",
//     inventoryId: "inv1",
//     itemName: "Paracetamol 500mg",
//     transactionType: "OUT",
//     quantity: 10,
//     referenceType: "admission",
//     referenceId: "adm1",
//     notes: "Dispensed for patient Maria Garcia",
//     performedBy: "Nurse Smith",
//     transactionDate: "2024-01-20T14:30:00",
//   },
//   {
//     id: "txn2",
//     inventoryId: "inv2",
//     itemName: "Surgical Masks",
//     transactionType: "OUT",
//     quantity: 25,
//     referenceType: "manual",
//     notes: "Daily consumption - OPD",
//     performedBy: "Admin Johnson",
//     transactionDate: "2024-01-20T09:00:00",
//   },
//   {
//     id: "txn3",
//     inventoryId: "inv4",
//     itemName: "Insulin Injection",
//     transactionType: "OUT",
//     quantity: 2,
//     referenceType: "appointment",
//     referenceId: "app123",
//     notes: "Administered to diabetic patient",
//     performedBy: "Dr. Johnson",
//     transactionDate: "2024-01-20T11:15:00",
//   },
// ]

// export class InventoryService {
//   static getInventory(): InventoryItem[] {
//     return mockInventory.filter((item) => item.isActive)
//   }

//   static getInventoryById(id: string): InventoryItem | undefined {
//     return mockInventory.find((item) => item.id === id)
//   }

//   static getStockAlerts(): StockAlert[] {
//     const alerts: StockAlert[] = []
//     const today = new Date()

//     mockInventory.forEach((item) => {
//       // Low stock alerts
//       if (item.currentStock <= item.minStockLevel) {
//         const severity =
//           item.currentStock === 0 ? "Critical" : item.currentStock < item.minStockLevel * 0.5 ? "High" : "Medium"
//         alerts.push({
//           id: `alert_low_${item.id}`,
//           inventoryId: item.id,
//           itemName: item.name,
//           alertType: "LOW_STOCK",
//           message: `${item.name} is running low (${item.currentStock} ${item.unit} remaining)`,
//           severity,
//           createdDate: today.toISOString(),
//           isResolved: false,
//         })
//       }

//       // Expiry alerts
//       if (item.expiryDate) {
//         const expiryDate = new Date(item.expiryDate)
//         const daysUntilExpiry = Math.ceil((expiryDate.getTime() - today.getTime()) / (1000 * 60 * 60 * 24))

//         if (daysUntilExpiry <= 0) {
//           alerts.push({
//             id: `alert_expired_${item.id}`,
//             inventoryId: item.id,
//             itemName: item.name,
//             alertType: "EXPIRED",
//             message: `${item.name} has expired (Expiry: ${item.expiryDate})`,
//             severity: "Critical",
//             createdDate: today.toISOString(),
//             isResolved: false,
//           })
//         } else if (daysUntilExpiry <= 30) {
//           alerts.push({
//             id: `alert_expiring_${item.id}`,
//             inventoryId: item.id,
//             itemName: item.name,
//             alertType: "EXPIRING_SOON",
//             message: `${item.name} expires in ${daysUntilExpiry} days`,
//             severity: daysUntilExpiry <= 7 ? "High" : "Medium",
//             createdDate: today.toISOString(),
//             isResolved: false,
//           })
//         }
//       }
//     })

//     return alerts.sort((a, b) => {
//       const severityOrder = { Critical: 0, High: 1, Medium: 2, Low: 3 }
//       return severityOrder[a.severity] - severityOrder[b.severity]
//     })
//   }

//   static getStockTransactions(): StockTransaction[] {
//     return mockStockTransactions.sort(
//       (a, b) => new Date(b.transactionDate).getTime() - new Date(a.transactionDate).getTime(),
//     )
//   }

//   static updateStock(
//     inventoryId: string,
//     quantity: number,
//     transactionType: StockTransaction["transactionType"],
//     notes: string,
//     referenceType: StockTransaction["referenceType"] = "manual",
//     referenceId?: string,
//   ): void {
//     const item = mockInventory.find((inv) => inv.id === inventoryId)
//     if (item) {
//       if (transactionType === "IN") {
//         item.currentStock += quantity
//       } else if (transactionType === "OUT") {
//         item.currentStock = Math.max(0, item.currentStock - quantity)
//       } else if (transactionType === "ADJUSTMENT") {
//         item.currentStock = quantity
//       }

//       // Add transaction record
//       const transaction: StockTransaction = {
//         id: `txn${Date.now()}`,
//         inventoryId,
//         itemName: item.name,
//         transactionType,
//         quantity,
//         referenceType,
//         referenceId,
//         notes,
//         performedBy: "Current User", // In real app, get from auth context
//         transactionDate: new Date().toISOString(),
//       }
//       mockStockTransactions.push(transaction)
//     }
//   }

//   static getInventoryStats() {
//     const totalItems = mockInventory.length
//     const lowStockItems = mockInventory.filter((item) => item.currentStock <= item.minStockLevel).length
//     const expiredItems = mockInventory.filter((item) => {
//       if (!item.expiryDate) return false
//       return new Date(item.expiryDate) <= new Date()
//     }).length
//     const totalValue = mockInventory.reduce((sum, item) => sum + item.currentStock * item.unitCost, 0)

//     return {
//       totalItems,
//       lowStockItems,
//       expiredItems,
//       totalValue: Math.round(totalValue),
//     }
//   }

//   static autoDeductForAdmission(admissionId: string, patientName: string): void {
//     // Auto-deduct common items used during admission
//     const commonItems = [
//       { id: "inv2", quantity: 2, notes: `Auto-deducted for admission - ${patientName}` },
//       { id: "inv5", quantity: 3, notes: `Auto-deducted for admission - ${patientName}` },
//     ]

//     commonItems.forEach((item) => {
//       this.updateStock(item.id, item.quantity, "OUT", item.notes, "admission", admissionId)
//     })
//   }
// }


export interface InventoryItem {
  id: string
  name: string
  category: "Medicine" | "Equipment" | "Supplies" | "Consumables"
  description: string
  currentStock: number
  minStockLevel: number
  maxStockLevel: number
  unit: string
  unitCost: number
  supplier: string
  expiryDate?: string
  batchNumber?: string
  lastRestockedDate: string
  isActive: boolean
  location: string
  usageRate: number // items used per day on average
}

export interface StockTransaction {
  id: string
  inventoryId: string
  itemName: string
  transactionType: "IN" | "OUT" | "ADJUSTMENT"
  quantity: number
  referenceType: "admission" | "appointment" | "manual" | "purchase"
  referenceId?: string
  notes: string
  performedBy: string
  transactionDate: string
}

export interface StockAlert {
  id: string
  inventoryId: string
  itemName: string
  alertType: "LOW_STOCK" | "EXPIRED" | "EXPIRING_SOON"
  message: string
  severity: "Low" | "Medium" | "High" | "Critical"
  createdDate: string
  isResolved: boolean
}

// Mock inventory data
export const mockInventory: InventoryItem[] = [
  /*
  {
    id: "inv1",
    name: "Paracetamol 500mg",
    category: "Medicine",
    description: "Pain relief and fever reduction medication",
    currentStock: 150,
    minStockLevel: 100,
    maxStockLevel: 500,
    unit: "tablets",
    unitCost: 0.5,
    supplier: "PharmaCorp Ltd",
    expiryDate: "2024-12-31",
    batchNumber: "PC2024001",
    lastRestockedDate: "2024-01-10",
    isActive: true,
    location: "Pharmacy - Shelf A1",
    usageRate: 25,
  },
  {
    id: "inv2",
    name: "Surgical Masks",
    category: "Supplies",
    description: "Disposable surgical face masks",
    currentStock: 45,
    minStockLevel: 100,
    maxStockLevel: 1000,
    unit: "pieces",
    unitCost: 0.25,
    supplier: "MedSupply Inc",
    lastRestockedDate: "2024-01-08",
    isActive: true,
    location: "Supply Room - Bin B2",
    usageRate: 50,
  },
  {
    id: "inv3",
    name: "Blood Pressure Monitor",
    category: "Equipment",
    description: "Digital blood pressure monitoring device",
    currentStock: 8,
    minStockLevel: 5,
    maxStockLevel: 15,
    unit: "units",
    unitCost: 150.0,
    supplier: "MedTech Solutions",
    lastRestockedDate: "2024-01-05",
    isActive: true,
    location: "Equipment Room - Rack C1",
    usageRate: 0.5,
  },
  {
    id: "inv4",
    name: "Insulin Injection",
    category: "Medicine",
    description: "Diabetes medication - rapid acting",
    currentStock: 25,
    minStockLevel: 50,
    maxStockLevel: 200,
    unit: "vials",
    unitCost: 45.0,
    supplier: "DiabetesCare Ltd",
    expiryDate: "2024-06-30",
    batchNumber: "DC2024002",
    lastRestockedDate: "2024-01-12",
    isActive: true,
    location: "Pharmacy - Refrigerator R1",
    usageRate: 8,
  },
  {
    id: "inv5",
    name: "Disposable Syringes",
    category: "Consumables",
    description: "Single-use sterile syringes 5ml",
    currentStock: 200,
    minStockLevel: 300,
    maxStockLevel: 1500,
    unit: "pieces",
    unitCost: 0.15,
    supplier: "MedSupply Inc",
    lastRestockedDate: "2024-01-15",
    isActive: true,
    location: "Supply Room - Drawer D3",
    usageRate: 75,
  },
  {
    id: "inv6",
    name: "Antibiotics - Amoxicillin",
    category: "Medicine",
    description: "Broad spectrum antibiotic capsules",
    currentStock: 80,
    minStockLevel: 60,
    maxStockLevel: 300,
    unit: "capsules",
    unitCost: 1.2,
    supplier: "PharmaCorp Ltd",
    expiryDate: "2024-03-15",
    batchNumber: "PC2024003",
    lastRestockedDate: "2024-01-18",
    isActive: true,
    location: "Pharmacy - Shelf A3",
    usageRate: 15,
  },
  */
]

export const mockStockTransactions: StockTransaction[] = [
  /*
  {
    id: "txn1",
    inventoryId: "inv1",
    itemName: "Paracetamol 500mg",
    transactionType: "OUT",
    quantity: 10,
    referenceType: "admission",
    referenceId: "adm1",
    notes: "Dispensed for patient Maria Garcia",
    performedBy: "Nurse Smith",
    transactionDate: "2024-01-20T14:30:00",
  },
  {
    id: "txn2",
    inventoryId: "inv2",
    itemName: "Surgical Masks",
    transactionType: "OUT",
    quantity: 25,
    referenceType: "manual",
    notes: "Daily consumption - OPD",
    performedBy: "Admin Johnson",
    transactionDate: "2024-01-20T09:00:00",
  },
  {
    id: "txn3",
    inventoryId: "inv4",
    itemName: "Insulin Injection",
    transactionType: "OUT",
    quantity: 2,
    referenceType: "appointment",
    referenceId: "app123",
    notes: "Administered to diabetic patient",
    performedBy: "Dr. Johnson",
    transactionDate: "2024-01-20T11:15:00",
  },
  */
]

export class InventoryService {
  static getInventory(): InventoryItem[] {
    return mockInventory.filter((item) => item.isActive)
  }

  static getInventoryById(id: string): InventoryItem | undefined {
    return mockInventory.find((item) => item.id === id)
  }

  static getStockAlerts(): StockAlert[] {
    const alerts: StockAlert[] = []
    const today = new Date()

    mockInventory.forEach((item) => {
      if (item.currentStock <= item.minStockLevel) {
        const severity =
          item.currentStock === 0 ? "Critical" : item.currentStock < item.minStockLevel * 0.5 ? "High" : "Medium"
        alerts.push({
          id: `alert_low_${item.id}`,
          inventoryId: item.id,
          itemName: item.name,
          alertType: "LOW_STOCK",
          message: `${item.name} is running low (${item.currentStock} ${item.unit} remaining)`,
          severity,
          createdDate: today.toISOString(),
          isResolved: false,
        })
      }

      if (item.expiryDate) {
        const expiryDate = new Date(item.expiryDate)
        const daysUntilExpiry = Math.ceil((expiryDate.getTime() - today.getTime()) / (1000 * 60 * 60 * 24))

        if (daysUntilExpiry <= 0) {
          alerts.push({
            id: `alert_expired_${item.id}`,
            inventoryId: item.id,
            itemName: item.name,
            alertType: "EXPIRED",
            message: `${item.name} has expired (Expiry: ${item.expiryDate})`,
            severity: "Critical",
            createdDate: today.toISOString(),
            isResolved: false,
          })
        } else if (daysUntilExpiry <= 30) {
          alerts.push({
            id: `alert_expiring_${item.id}`,
            inventoryId: item.id,
            itemName: item.name,
            alertType: "EXPIRING_SOON",
            message: `${item.name} expires in ${daysUntilExpiry} days`,
            severity: daysUntilExpiry <= 7 ? "High" : "Medium",
            createdDate: today.toISOString(),
            isResolved: false,
          })
        }
      }
    })

    return alerts.sort((a, b) => {
      const severityOrder = { Critical: 0, High: 1, Medium: 2, Low: 3 }
      return severityOrder[a.severity] - severityOrder[b.severity]
    })
  }

  static getStockTransactions(): StockTransaction[] {
    return mockStockTransactions.sort(
      (a, b) => new Date(b.transactionDate).getTime() - new Date(a.transactionDate).getTime(),
    )
  }

  static updateStock(
    inventoryId: string,
    quantity: number,
    transactionType: StockTransaction["transactionType"],
    notes: string,
    referenceType: StockTransaction["referenceType"] = "manual",
    referenceId?: string,
  ): void {
    const item = mockInventory.find((inv) => inv.id === inventoryId)
    if (item) {
      if (transactionType === "IN") item.currentStock += quantity
      else if (transactionType === "OUT") item.currentStock = Math.max(0, item.currentStock - quantity)
      else if (transactionType === "ADJUSTMENT") item.currentStock = quantity

      const transaction: StockTransaction = {
        id: `txn${Date.now()}`,
        inventoryId,
        itemName: item.name,
        transactionType,
        quantity,
        referenceType,
        referenceId,
        notes,
        performedBy: "Current User",
        transactionDate: new Date().toISOString(),
      }

      mockStockTransactions.push(transaction)
    }
  }

  static getInventoryStats() {
    const totalItems = mockInventory.length
    const lowStockItems = mockInventory.filter((item) => item.currentStock <= item.minStockLevel).length
    const expiredItems = mockInventory.filter((item) => item.expiryDate && new Date(item.expiryDate) <= new Date())
      .length
    const totalValue = mockInventory.reduce((sum, item) => sum + item.currentStock * item.unitCost, 0)

    return {
      totalItems,
      lowStockItems,
      expiredItems,
      totalValue: Math.round(totalValue),
    }
  }

  static autoDeductForAdmission(admissionId: string, patientName: string): void {
    const commonItems = [
      { id: "inv2", quantity: 2, notes: `Auto-deducted for admission - ${patientName}` },
      { id: "inv5", quantity: 3, notes: `Auto-deducted for admission - ${patientName}` },
    ]

    commonItems.forEach((item) => {
      this.updateStock(item.id, item.quantity, "OUT", item.notes, "admission", admissionId)
    })
  }
}
