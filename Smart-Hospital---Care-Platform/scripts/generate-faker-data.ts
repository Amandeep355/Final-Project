/**
 * generate-faker-data.ts
 *
 * Generates JSON snapshot files for the Smart Hospital project.
 * - Outputs are written to ./scripts/data/*.json
 * - Uses @faker-js/faker to create Indian-style data (excluding Assam)
 *
 * Run: npm run seed:json   (or `ts-node ./scripts/generate-faker-data.ts`)
 */

import { writeFileSync, mkdirSync, existsSync } from "fs"
import { join } from "path"
import { faker } from "@faker-js/faker"

// helpers
const dataDir = join(process.cwd(), "scripts", "data")
if (!existsSync(dataDir)) mkdirSync(dataDir, { recursive: true })

const nowIso = () => new Date().toISOString()
const dateDaysAgo = (days: number) => new Date(Date.now() - days * 24 * 60 * 60 * 1000).toISOString().split("T")[0]
const randInt = (min: number, max: number) => Math.floor(Math.random() * (max - min + 1)) + min
const pick = <T,>(arr: T[]) => arr[Math.floor(Math.random() * arr.length)]

// --- Custom Indian data  ---
const indianCities = [
  "Mumbai", "Delhi", "Bengaluru", "Chennai", "Kolkata", "Hyderabad", "Pune", "Ahmedabad",
  "Jaipur", "Lucknow", "Kanpur", "Surat", "Nagpur", "Indore", "Bhopal", "Coimbatore",
  "Thiruvananthapuram", "Visakhapatnam", "Vijayawada", "Patna"
]

const hospitalNames = [
  "City General Hospital", "Metro Medical Center", "Regional Specialty Hospital",
  "Emergency Care Center", "National Health Institute", "Green Valley Hospital",
  "Lotus Multispeciality", "Savera Hospital"
]

// Indian-ish first and last name pools 
const indianFirstNames = [
  "Aarav","Vivaan","Aditya","Arjun","Rohan","Rahul","Karan","Siddharth","Ankit","Dev",
  "Riya","Ananya","Diya","Aadhya","Isha","Meera","Kavya","Sanya","Nisha","Pooja",
  "Samar","Kabir","Arnav","Neha","Priya","Manish","Sunita","Amit","Rohit","Sneha"
]

const indianLastNames = [
  "Sharma","Verma","Iyer","Krishnan","Menon","Patel","Reddy","Nair","Singh","Kaur",
  "Chopra","Mehta","Desai","Ghosh","Banerjee","Joshi","Bose","Kapoor","Malhotra","Gupta"
]

// Type for users
type UserRole = "hospital_admin" | "doctor" | "nurse" | "patient" | "city_authority"
const roles: UserRole[] = ["hospital_admin", "doctor", "nurse", "patient", "city_authority"]

// simple id generators
let idCounter = 1000
const nextId = (prefix = "") => `${prefix}${idCounter++}`

// helper to produce an Indian-style mobile number as string (starting with 6-9)
const indianMobile = () => `+91-${faker.number.int({ min: 6000000000, max: 9999999999 }).toString()}`

// --- GENERATE HOSPITALS (cityHospitals.json) ---
const hospitals = Array.from({ length: 8 }).map((_, i) => {
  const city = pick(indianCities)
  const name = hospitalNames[i % hospitalNames.length] + (i === 0 ? "" : ` ${city}`)
  const totalBeds = randInt(80, 400)
  const availableBeds = Math.max(0, Math.floor(totalBeds * (0.1 + Math.random() * 0.45)))
  const icuBeds = Math.max(2, Math.floor(totalBeds * (0.03 + Math.random() * 0.07)))
  const availableIcuBeds = Math.max(0, Math.floor(icuBeds * Math.random()))
  const emergencyBeds = Math.max(4, Math.floor(totalBeds * (0.02 + Math.random() * 0.06)))
  const availableEmergencyBeds = Math.max(0, Math.floor(emergencyBeds * Math.random()))
  const maxOpd = Math.floor(80 + Math.random() * 200)
  const currentOpd = Math.floor(maxOpd * (0.4 + Math.random() * 0.6))
  return {
    id: `h${100 + i}`,
    name,
    address: `${faker.location.streetAddress()}, ${city}`,
    phone: indianMobile(),
    coordinates: { lat: Number(faker.location.latitude()), lng: Number(faker.location.longitude()) },
    totalBeds,
    availableBeds,
    occupancyRate: Math.round(((totalBeds - availableBeds) / totalBeds) * 10) / 10,
    icuBeds,
    availableIcuBeds,
    icuOccupancyRate: Math.round(((icuBeds - availableIcuBeds) / (icuBeds || 1)) * 10) / 10,
    emergencyBeds,
    availableEmergencyBeds,
    emergencyOccupancyRate: Math.round(((emergencyBeds - availableEmergencyBeds) / (emergencyBeds || 1)) * 10) / 10,
    currentOpdLoad: currentOpd,
    maxOpdCapacity: maxOpd,
    opdUtilization: Math.round((currentOpd / maxOpd) * 100 * 10) / 10,
    averageWaitTime: randInt(10, 90),
    status: pick(["Normal", "High Load", "Critical", "Offline"]),
    lastUpdated: nowIso(),
  }
})

// --- GENERATE USERS (auth/users.json) ---
const users = [
  // one admin
  {
    id: nextId("u"),
    email: "admin@" + hospitals[0].name.replace(/\s+/g, "").toLowerCase() + ".in",
    role: "hospital_admin" as UserRole,
    firstName: "Admin",
    lastName: "User",
    phone: indianMobile(),
    hospitalId: hospitals[0].id,
    hospitalName: hospitals[0].name,
    password: "admin123" // for local dev only; remove later
  },
  // doctor, nurse, patient, city authority examples
  ...Array.from({ length: 10 }).map(() => {
    const role = pick(roles)
    const fname = pick(indianFirstNames)
    const lname = pick(indianLastNames)
    const hospital = pick(hospitals)
    return {
      id: nextId("u"),
      email: `${fname.toLowerCase()}.${lname.toLowerCase()}@${hospital.name.replace(/\s+/g, "").toLowerCase()}.in`,
      role,
      firstName: fname,
      lastName: lname,
      phone: indianMobile(),
      hospitalId: role === "hospital_admin" || role === "doctor" || role === "nurse" ? hospital.id : undefined,
      hospitalName: role === "hospital_admin" || role === "doctor" || role === "nurse" ? hospital.name : undefined,
      password: "password123"
    }
  })
]

// --- GENERATE DOCTORS (for mock-data / patient lists) ---
const doctorPool = Array.from({ length: 20 }).map(() => {
  const fname = pick(indianFirstNames)
  const lname = pick(indianLastNames)
  const specializations = ["Cardiology","Emergency Medicine","Orthopedics","Internal Medicine","Pediatrics","Neurology","General Surgery"]
  const department = pick(["Cardiology","Emergency","Orthopedics","Internal Medicine","Pediatrics","Neurology","Surgery"])
  return {
    id: nextId("d"),
    name: `Dr. ${fname} ${lname}`,
    specialization: pick(specializations),
    department,
    phone: indianMobile(),
    email: `${fname.toLowerCase()}.${lname.toLowerCase()}@${department.replace(/\s+/g,"").toLowerCase()}.hospital.in`,
    availableSlots: ["09:00","10:30","14:00","15:30"].slice(0, randInt(2,4)),
    currentPatients: randInt(0, 12),
    maxPatients: randInt(10, 30),
  }
})

// --- GENERATE PATIENT PROFILES ---
const patients = Array.from({ length: 120 }).map(() => {
  const fname = pick(indianFirstNames)
  const lname = pick(indianLastNames)
  const dobYear = randInt(1940, 2022)
  return {
    id: nextId("p"),
    name: `${fname} ${lname}`,
    age: new Date().getFullYear() - dobYear,
    gender: pick(["Male","Female","Other"]),
    phone: indianMobile(),
    email: `${fname.toLowerCase()}.${lname.toLowerCase()}@example.in`,
    emergencyContact: indianMobile(),
    admissionDate: Math.random() > 0.85 ? dateDaysAgo(randInt(1,20)) : undefined,
    dischargeDate: undefined,
    status: pick(["Waiting","In Treatment","Admitted","Discharged"]),
    queuePosition: undefined,
    assignedDoctor: pick(doctorPool).id,
    bedNumber: Math.random() > 0.7 ? `GEN-${randInt(100,400)}` : undefined,
    department: pick(["Cardiology","Emergency","Orthopedics","General Medicine","Pediatrics"])
  }
})

// --- ADMISSIONS ---
const admissions = Array.from({ length: 80 }).map(() => {
  const patient = pick(patients)
  const admType = pick(["Regular","Emergency","Surgery","ICU"])
  const admitDate = dateDaysAgo(randInt(0, 40))
  const actualDischarged = Math.random() > 0.6 ? dateDaysAgo(randInt(0, 30)) : undefined
  return {
    id: nextId("adm"),
    patientId: patient.id,
    patientName: patient.name,
    age: patient.age,
    gender: patient.gender,
    phone: patient.phone,
    emergencyContact: patient.emergencyContact,
    bedId: `bed${randInt(1,300)}`,
    bedNumber: patient.bedNumber || `GEN-${randInt(100,400)}`,
    admittingDoctorId: pick(doctorPool).id,
    admittingDoctorName: pick(doctorPool).name,
    admissionDate: new Date(admitDate + "T10:00:00Z").toISOString(),
    expectedDischargeDate: new Date(Date.now() + randInt(1,14) * 24 * 3600 * 1000).toISOString().split("T")[0],
    actualDischargeDate: actualDischarged ? new Date(actualDischarged + "T16:30:00Z").toISOString() : undefined,
    admissionType: admType,
    diagnosis: pick(["Fever","Fracture","Chest Pain","Appendicitis","Infection","Hypertension"]),
    treatmentPlan: "Standard care as per protocol",
    status: actualDischarged ? "Discharged" : "Active",
    dischargeSummary: actualDischarged ? "Recovered and discharged" : undefined,
    totalCost: randInt(2000, 50000),
    insuranceInfo: Math.random() > 0.7 ? {
      provider: pick(["HealthCare Plus","Mediclaim India","SafeHealth Insurance"]),
      policyNumber: `POL${randInt(100000,999999)}`,
      coverageAmount: randInt(10000, 40000)
    } : undefined
  }
})

// --- EMERGENCY CASES & AMBULANCES ---
const ambulances = Array.from({ length: 12 }).map(() => ({
  id: nextId("amb"),
  vehicleNumber: `MH-${randInt(1000,9999)}`,
  status: pick(["Available","En Route","At Scene","Transporting","Maintenance"]),
  location: pick(indianCities),
  crew: [pick(indianFirstNames) + " " + pick(indianLastNames), pick(indianFirstNames) + " " + pick(indianLastNames)],
  estimatedArrival: Math.random() > 0.5 ? new Date(Date.now() + randInt(1,45)*60000).toISOString() : undefined,
  currentCase: undefined
}))

const emergencyCases = Array.from({ length: 40 }).map(() => {
  const severity = pick(["Critical","High","Medium","Low"])
  const status = pick(["Incoming","In Treatment","Stabilized","Discharged"])
  const vitals = {
    bloodPressure: `${randInt(90,180)}/${randInt(60,120)}`,
    heartRate: randInt(50,140),
    temperature: Math.round((36 + Math.random() * 3) * 10) / 10,
    oxygenSaturation: randInt(80,100)
  }
  const assigned = Math.random() > 0.6 ? pick(doctorPool).name : undefined
  return {
    id: nextId("EM"),
    patientName: pick(patients).name,
    age: randInt(1, 90),
    gender: pick(["Male","Female"]),
    condition: pick(["Chest Pain","RTA","Fracture","Dehydration","Breathlessness","Seizure"]),
    severity,
    arrivalTime: nowIso(),
    status,
    assignedDoctor: assigned,
    estimatedTime: Math.random() > 0.4 ? `${randInt(5,60)} mins` : undefined,
    vitals
  }
})

// --- OPD Queue & Beds ---
const opdQueue = Array.from({ length: 60 }).map((_, i) => {
  const patient = pick(patients)
  const doc = pick(doctorPool)
  const priority = Math.random() > 0.9 ? "Emergency" : Math.random() > 0.7 ? "Urgent" : "Normal"
  return {
    id: nextId("q"),
    patientId: patient.id,
    patientName: patient.name,
    doctorId: doc.id,
    doctorName: doc.name,
    department: doc.department,
    appointmentTime: `${randInt(8,16)}:${["00","15","30","45"][randInt(0,3)]}`,
    queuePosition: i + 1,
    estimatedWaitTime: randInt(0, 90),
    status: pick(["Waiting","In Progress","Completed","Skipped"]),
    priority
  }
})

const beds = Array.from({ length: 300 }).map((_, i) => {
  const types = ["General","ICU","Emergency","Private"]
  const t = pick(types)
  const occupied = Math.random() > 0.6
  return {
    id: `bed${i+1}`,
    bedNumber: t === "General" ? `GEN-${100 + i}` : t === "ICU" ? `ICU-${String(i+1).padStart(2,"0")}` : `B-${i+1}`,
    bedType: t,
    ward: `${t} Ward`,
    floor: randInt(0, 4),
    isOccupied: occupied,
    patientId: occupied ? pick(patients).id : undefined,
    patientName: occupied ? pick(patients).name : undefined,
    admissionDate: occupied ? dateDaysAgo(randInt(1,20)) : undefined,
    expectedDischarge: occupied && Math.random() > 0.5 ? dateDaysAgo(-randInt(1,10)) : undefined,
    assignedDoctor: occupied ? pick(doctorPool).name : undefined
  }
})

// --- INVENTORY & STOCK TRANSACTIONS ---
const inventory = Array.from({ length: 80 }).map(() => {
  const cat = pick(["Medicine","Equipment","Supplies","Consumables"])
  const name = cat === "Medicine" ? `${pick(["Paracetamol","Amoxicillin","Metformin","Aspirin","Cefixime"])} ${randInt(100,1000)}mg` :
               cat === "Equipment" ? pick(["BP Monitor","ECG Machine","Infusion Pump","Ultrasound"]) :
               pick(["Surgical Masks","Gloves","Syringes"])
  const expiry = Math.random() > 0.5 ? dateDaysAgo(-randInt(10,800)) : undefined
  return {
    id: nextId("inv"),
    name,
    category: cat,
    description: faker.commerce.productDescription(),
    currentStock: randInt(0, 800),
    minStockLevel: randInt(10, 200),
    maxStockLevel: randInt(300, 2000),
    unit: cat === "Equipment" ? "units" : cat === "Medicine" ? "tablets" : "pieces",
    unitCost: Math.round((Math.random() * 200 + 0.5) * 100) / 100,
    supplier: faker.company.name(),
    expiryDate: expiry,
    batchNumber: `BATCH-${randInt(1000,9999)}`,
    lastRestockedDate: dateDaysAgo(randInt(1,120)),
    isActive: true,
    location: `${pick(hospitals).name} - Shelf ${pick(["A1","B2","C3","R1"])}`,
    usageRate: Number((Math.random() * 50).toFixed(1))
  }
})

const stockTxns = Array.from({ length: 60 }).map(() => ({
  id: nextId("txn"),
  inventoryId: pick(inventory).id,
  itemName: pick(inventory).name,
  transactionType: pick(["IN","OUT","ADJUSTMENT"]),
  quantity: randInt(1, 200),
  referenceType: pick(["admission","appointment","manual","purchase"]),
  referenceId: Math.random() > 0.6 ? pick(admissions).id : undefined,
  notes: faker.lorem.sentence(),
  performedBy: `${pick(indianFirstNames)} ${pick(indianLastNames)}`,
  transactionDate: new Date(Date.now() - randInt(0, 60) * 86400000).toISOString()
}))

// --- LABORATORY (lab tests + equipment) ---
const labTests = Array.from({ length: 60 }).map(() => {
  const categories = ["Blood","Urine","Imaging","Pathology","Microbiology"]
  const cat = pick(categories)
  const status = pick(["Pending","In Progress","Completed","Reviewed"])
  return {
    id: nextId("LAB"),
    patientName: pick(patients).name,
    patientId: pick(patients).id,
    testType: pick(["Complete Blood Count","Lipid Profile","Chest X-Ray","Ultrasound Abdomen","Urine Routine"]),
    category: cat,
    status,
    priority: pick(["Urgent","High","Normal","Low"]),
    orderedBy: pick(doctorPool).name,
    orderedDate: dateDaysAgo(randInt(0, 30)),
    completedDate: status === "Completed" ? dateDaysAgo(randInt(0,10)) : undefined,
    results: status === "Completed" ? faker.lorem.sentence() : undefined,
    normalRange: "Refer lab manual"
  }
})

const labEquipment = [
  { id: nextId("EQ"), name: "Hematology Analyzer", type: "Blood Analysis" },
  { id: nextId("EQ"), name: "X-Ray Machine", type: "Imaging" },
  { id: nextId("EQ"), name: "Ultrasound", type: "Imaging" }
].map((eq) => ({
  ...eq,
  status: pick(["Available","In Use","Maintenance","Out of Order"]),
  location: `${pick(hospitals).name} - Lab`,
  lastMaintenance: dateDaysAgo(randInt(30,300)),
  nextMaintenance: dateDaysAgo(-randInt(30,90)),
  utilizationRate: randInt(10, 95)
}))

// --- PHARMACY (meds + prescriptions) ---
const medications = Array.from({ length: 80 }).map(() => {
  const forms = ["Tablet","Capsule","Injection","Syrup","Cream","Drops"]
  const medName = pick(["Paracetamol","Amoxicillin","Azithromycin","Metformin","Pantoprazole","Cetirizine"])
  return {
    id: nextId("MED"),
    name: medName,
    genericName: medName,
    category: pick(["Analgesic","Antibiotic","Antidiabetic","Antacid","Antihistamine"]),
    dosageForm: pick(forms),
    strength: `${randInt(5,500)}mg`,
    currentStock: randInt(0, 1000),
    minStock: randInt(10, 200),
    maxStock: randInt(200, 2000),
    unitPrice: Number((Math.random() * 200).toFixed(2)),
    expiryDate: dateDaysAgo(-randInt(30,900)),
    batchNumber: `B${randInt(1000,9999)}`,
    supplier: faker.company.name()
  }
})

const prescriptions = Array.from({ length: 40 }).map(() => {
  const meds = Array.from({ length: randInt(1,4) }).map(() => {
    const med = pick(medications)
    return {
      medicationId: med.id,
      medicationName: med.name,
      dosage: `${randInt(1,2)} ${pick(["tablet","capsule"])}`,
      frequency: pick(["Once daily","Twice daily","Thrice daily"]),
      duration: `${randInt(3,14)} days`,
      quantity: randInt(1,20)
    }
  })
  return {
    id: nextId("RX"),
    patientName: pick(patients).name,
    patientId: pick(patients).id,
    doctorName: pick(doctorPool).name,
    medications: meds,
    status: pick(["Pending","Dispensed","Partially Dispensed","Cancelled"]),
    prescribedDate: dateDaysAgo(randInt(0,30)),
    dispensedDate: Math.random() > 0.6 ? dateDaysAgo(randInt(0,10)) : undefined,
    totalAmount: Math.round(meds.reduce((s, m) => s + (m.quantity * (Math.random()*50+5)), 0) * 100) / 100
  }
})

// --- STAFF, SCHEDULES, EQUIPMENT ---
const staff = Array.from({ length: 80 }).map(() => {
  const rolesArr = ["Doctor","Nurse","Technician","Administrator","Support"]
  const role = pick(rolesArr)
  const fname = pick(indianFirstNames)
  const lname = pick(indianLastNames)
  return {
    id: nextId("ST"),
    name: `${fname} ${lname}`,
    role,
    department: pick(["Cardiology","Emergency","Orthopedics","Pharmacy","Radiology","Lab","Admin"]),
    specialization: role === "Doctor" ? pick(["Cardiology","Emergency Medicine","Orthopedics","Internal Medicine"]) : undefined,
    status: pick(["On Duty","Off Duty","On Leave","Emergency Call"]),
    shift: pick(["Morning","Evening","Night"]),
    contactNumber: indianMobile(),
    email: `${fname.toLowerCase()}.${lname.toLowerCase()}@hospital.in`,
    experience: randInt(1,25),
    certifications: [pick(["BLS","ACLS","RN","MBBS","MD","PhD","ATLS"])]
  }
})

const schedules = Array.from({ length: 120 }).map(() => {
  const member = pick(staff)
  const shift = pick(["Morning","Evening","Night"])
  const date = dateDaysAgo(randInt(0, 30))
  return {
    id: nextId("SCH"),
    staffId: member.id,
    staffName: member.name,
    date,
    shift,
    department: member.department,
    status: pick(["Scheduled","Completed","Absent","Overtime"]),
    startTime: shift === "Night" ? "20:00" : shift === "Morning" ? "08:00" : "14:00",
    endTime: shift === "Night" ? "08:00" : shift === "Morning" ? "16:00" : "22:00"
  }
})

const equipment = Array.from({ length: 40 }).map(() => {
  const types = ["Medical","Diagnostic","Surgical","Life Support","Monitoring"]
  return {
    id: nextId("EQ"),
    name: pick(["Ventilator","MRI Scanner","ECG Machine","Infusion Pump","Defibrillator","Ultrasound"]),
    type: pick(types) as any,
    model: `Model-${randInt(100,999)}`,
    manufacturer: faker.company.name(),
    status: pick(["Available","In Use","Maintenance","Out of Order","Calibration"]),
    location: `${pick(hospitals).name} - Dept ${pick(["A","B","C"])}`,
    lastMaintenance: dateDaysAgo(randInt(1,365)),
    nextMaintenance: dateDaysAgo(-randInt(1,120)),
    purchaseDate: dateDaysAgo(randInt(365,3650)),
    warrantyExpiry: dateDaysAgo(-randInt(30,1000)),
    cost: Math.round(Math.random() * 2000000)
  }
})

// --- MOCK (high level) for dashboard snapshots ---
const mockData = {
  hospitals,
  doctors: doctorPool,
  patients: patients.slice(0, 50),
  appointments: Array.from({ length: 40 }).map(() => ({
    id: nextId("a"),
    patientId: pick(patients).id,
    doctorId: pick(doctorPool).id,
    date: dateDaysAgo(randInt(0,14)),
    time: `${randInt(8,17)}:${["00","15","30","45"][randInt(0,3)]}`,
    status: pick(["Scheduled","In Progress","Completed","Cancelled"]),
    department: pick(["Cardiology","Orthopedics","General Medicine","Pediatrics"]),
    type: pick(["Consultation","Follow-up","Emergency"])
  }))
}

// --- PATIENT-SPECIFIC SNAPSHOT (single profile example + lists) ---
const patientSnapshot = {
  profile: patients[0],
  appointments: prescriptions.slice(0, 5).map((p) => ({
    id: nextId("apt"),
    patientId: p.patientId || pick(patients).id,
    doctorId: pick(doctorPool).id,
    doctorName: pick(doctorPool).name,
    department: pick(["Cardiology","Orthopedics"]),
    appointmentDate: dateDaysAgo(randInt(1,10)),
    appointmentTime: `${randInt(9,16)}:30`,
    status: "Scheduled"
  })),
  admissions: admissions.slice(0, 6)
}

// --- Write files to disk ---
const outputs: { filename: string; payload: any }[] = [
  { filename: "cityHospitals.json", payload: hospitals },
  { filename: "users.json", payload: users },
  { filename: "mock-data.json", payload: mockData },
  { filename: "patient-data.json", payload: patientSnapshot },
  { filename: "admissions.json", payload: admissions },
  { filename: "emergency.json", payload: { ambulances, emergencyCases } },
  { filename: "opdQueue.json", payload: opdQueue },
  { filename: "beds.json", payload: beds },
  { filename: "inventory.json", payload: { inventory, stockTxns } },
  { filename: "laboratory.json", payload: { labTests, labEquipment } },
  { filename: "pharmacy.json", payload: { medications, prescriptions } },
  { filename: "staff.json", payload: { staff, schedules, equipment } },
]

for (const out of outputs) {
  const path = join(dataDir, out.filename)
  writeFileSync(path, JSON.stringify(out.payload, null, 2), "utf-8")
  console.log(`Wrote ${out.filename} (${Array.isArray(out.payload) ? out.payload.length : Object.keys(out.payload).length} items)`)
}

console.log("Faker generation complete. Files written to ./scripts/data/")
