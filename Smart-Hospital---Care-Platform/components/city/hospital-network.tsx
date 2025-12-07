"use client"

import { useState, useEffect } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import api from "@/lib/api-client"

// Types based on your DB tables

type Hospital = {
  id: string
  name: string
  address: string
  phone: string
  email: string | null
  license_number: string
  total_beds: number
  icu_beds: number
  emergency_beds: number
  max_opd_capacity: number
  is_active: boolean | null
}

type CityHospitalStat = {
  id: string
  hospital_id: string
  stat_date: string
  total_beds: number
  occupied_beds: number
  icu_beds: number
  occupied_icu_beds: number
  emergency_beds: number
  occupied_emergency_beds: number
  opd_appointments: number
  opd_completed: number
  average_wait_time: number | null
}

// View model for this component (replacing CityHospitalData)
type HospitalNetworkItem = {
  id: string
  name: string
  address: string
  phone: string
  status: "Normal" | "High Load" | "Critical" | "Offline"
  lastUpdated: string
  occupancyRate: number
  availableBeds: number
  totalBeds: number
  opdUtilization: number
  currentOpdLoad: number
  maxOpdCapacity: number
  averageWaitTime: number
  availableIcuBeds: number
  icuBeds: number
  icuOccupancyRate: number
  availableEmergencyBeds: number
  emergencyBeds: number
  emergencyOccupancyRate: number
  coordinates: {
    lat: number
    lng: number
  }
}

export function HospitalNetwork() {
  const [hospitals, setHospitals] = useState<HospitalNetworkItem[]>([])
  const [selectedHospital, setSelectedHospital] = useState<HospitalNetworkItem | null>(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)

  useEffect(() => {
    async function fetchData() {
      try {
        setLoading(true)
        setError(null)

        const [hospitalsRes, statsRes] = await Promise.all([
          api.get<Hospital[]>("/api/hospitals"),
          api.get<CityHospitalStat[]>("/api/city-hospital-stats"),
        ])

        const hospitalsData = hospitalsRes.data
        const statsData = statsRes.data

        // Map hospitals + stats into HospitalNetworkItem[]
        const items: HospitalNetworkItem[] = hospitalsData.map((hospital) => {
          const stat = statsData.find((s) => s.hospital_id === hospital.id)

          if (!stat) {
            return {
              id: hospital.id,
              name: hospital.name,
              address: hospital.address,
              phone: hospital.phone,
              status: "Offline",
              lastUpdated: new Date().toISOString(),
              occupancyRate: 0,
              availableBeds: hospital.total_beds,
              totalBeds: hospital.total_beds,
              opdUtilization: 0,
              currentOpdLoad: 0,
              maxOpdCapacity: hospital.max_opd_capacity,
              averageWaitTime: 0,
              availableIcuBeds: hospital.icu_beds,
              icuBeds: hospital.icu_beds,
              icuOccupancyRate: 0,
              availableEmergencyBeds: hospital.emergency_beds,
              emergencyBeds: hospital.emergency_beds,
              emergencyOccupancyRate: 0,
              coordinates: {
                lat: 0,
                lng: 0,
              },
            }
          }

          const totalBeds = stat.total_beds
          const occupiedBeds = stat.occupied_beds
          const availableBeds = totalBeds - occupiedBeds

          const icuBeds = stat.icu_beds
          const occupiedIcuBeds = stat.occupied_icu_beds
          const availableIcuBeds = icuBeds - occupiedIcuBeds

          const emergencyBeds = stat.emergency_beds
          const occupiedEmergencyBeds = stat.occupied_emergency_beds
          const availableEmergencyBeds = emergencyBeds - occupiedEmergencyBeds

          const occupancyRate = totalBeds > 0 ? (occupiedBeds / totalBeds) * 100 : 0
          const icuOccupancyRate = icuBeds > 0 ? (occupiedIcuBeds / icuBeds) * 100 : 0
          const emergencyOccupancyRate =
            emergencyBeds > 0 ? (occupiedEmergencyBeds / emergencyBeds) * 100 : 0

          const currentOpdLoad = stat.opd_appointments
          const maxOpdCapacity = hospital.max_opd_capacity || 100
          const opdUtilization =
            maxOpdCapacity > 0 ? (currentOpdLoad / maxOpdCapacity) * 100 : 0

          let status: HospitalNetworkItem["status"]
          if (!hospital.is_active) {
            status = "Offline"
          } else if (occupancyRate >= 95 || icuOccupancyRate >= 95 || emergencyOccupancyRate >= 95) {
            status = "Critical"
          } else if (occupancyRate >= 80 || icuOccupancyRate >= 80 || emergencyOccupancyRate >= 80) {
            status = "High Load"
          } else {
            status = "Normal"
          }

          return {
            id: hospital.id,
            name: hospital.name,
            address: hospital.address,
            phone: hospital.phone,
            status,
            lastUpdated: stat.stat_date,
            occupancyRate,
            availableBeds,
            totalBeds,
            opdUtilization,
            currentOpdLoad,
            maxOpdCapacity,
            averageWaitTime: stat.average_wait_time ?? 0,
            availableIcuBeds,
            icuBeds,
            icuOccupancyRate,
            availableEmergencyBeds,
            emergencyBeds,
            emergencyOccupancyRate,
            coordinates: {
              lat: 0,
              lng: 0,
            },
          }
        })

        setHospitals(items)
        if (items.length > 0) {
          setSelectedHospital(items[0])
        }

        console.log("Hospital network items from API:", items.length)
      } catch (err) {
        console.error("Failed to load hospital network data", err)
        setError("Failed to load hospital network data from server.")
      } finally {
        setLoading(false)
      }
    }

    fetchData()

    const interval = setInterval(() => {
      fetchData()
    }, 60000)

    return () => clearInterval(interval)
  }, [])

  const getStatusColor = (status: HospitalNetworkItem["status"]) => {
    switch (status) {
      case "Normal":
        return "bg-chart-1 text-white"
      case "High Load":
        return "bg-chart-4 text-white"
      case "Critical":
        return "bg-destructive text-destructive-foreground"
      case "Offline":
        return "bg-muted text-muted-foreground"
      default:
        return "bg-muted text-muted-foreground"
    }
  }

  const getOccupancyColor = (rate: number) => {
    if (rate >= 95) return "text-destructive"
    if (rate >= 85) return "text-chart-4"
    if (rate >= 70) return "text-chart-2"
    return "text-chart-1"
  }

  if (loading) {
    return (
      <Card className="border-border">
        <CardHeader>
          <CardTitle className="font-serif">Hospital Network Status</CardTitle>
          <CardDescription>Loading real-time capacity and performance...</CardDescription>
        </CardHeader>
        <CardContent>
          <p className="text-muted-foreground">Loading hospitals...</p>
        </CardContent>
      </Card>
    )
  }

  if (error) {
    return (
      <Card className="border-border">
        <CardHeader>
          <CardTitle className="font-serif">Hospital Network Status</CardTitle>
        </CardHeader>
        <CardContent>
          <p className="text-destructive">{error}</p>
        </CardContent>
      </Card>
    )
  }

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-2xl font-serif font-black text-foreground">Hospital Network Status</h2>
          <p className="text-muted-foreground">Real-time capacity and performance across all city hospitals</p>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Hospital List */}
        <div className="space-y-4">
          {hospitals.map((hospital) => (
            <Card
              key={hospital.id}
              className={`border-border cursor-pointer transition-all hover:shadow-md ${
                selectedHospital?.id === hospital.id ? "ring-2 ring-primary" : ""
              }`}
              onClick={() => setSelectedHospital(hospital)}
            >
              <CardHeader className="pb-3">
                <div className="flex items-center justify-between">
                  <div>
                    <CardTitle className="text-lg font-serif">{hospital.name}</CardTitle>
                    <CardDescription>{hospital.address}</CardDescription>
                  </div>
                  <div className="flex items-center gap-2">
                    <Badge className={getStatusColor(hospital.status)}>{hospital.status}</Badge>
                    <div className="text-right">
                      <p className="text-xs text-muted-foreground">Updated</p>
                      <p className="text-xs font-medium">
                        {new Date(hospital.lastUpdated).toLocaleTimeString()}
                      </p>
                    </div>
                  </div>
                </div>
              </CardHeader>
              <CardContent className="pt-0">
                <div className="grid grid-cols-3 gap-4">
                  <div className="text-center">
                    <p className={`text-xl font-bold ${getOccupancyColor(hospital.occupancyRate)}`}>
                      {Math.round(hospital.occupancyRate)}%
                    </p>
                    <p className="text-xs text-muted-foreground">Bed Occupancy</p>
                    <p className="text-xs text-muted-foreground">
                      {hospital.availableBeds}/{hospital.totalBeds} available
                    </p>
                  </div>
                  <div className="text-center">
                    <p className={`text-xl font-bold ${getOccupancyColor(hospital.opdUtilization)}`}>
                      {Math.round(hospital.opdUtilization)}%
                    </p>
                    <p className="text-xs text-muted-foreground">OPD Load</p>
                    <p className="text-xs text-muted-foreground">
                      {hospital.currentOpdLoad}/{hospital.maxOpdCapacity}
                    </p>
                  </div>
                  <div className="text-center">
                    <p className="text-xl font-bold text-foreground">{hospital.averageWaitTime}m</p>
                    <p className="text-xs text-muted-foreground">Avg Wait</p>
                    <p className="text-xs text-muted-foreground">Current</p>
                  </div>
                </div>

                {/* Bed Type Breakdown */}
                <div className="mt-4 pt-3 border-t border-border">
                  <div className="grid grid-cols-3 gap-2 text-xs">
                    <div className="text-center">
                      <p className="font-medium text-foreground">
                        ICU: {hospital.availableIcuBeds}/{hospital.icuBeds}
                      </p>
                      <p className={`${getOccupancyColor(hospital.icuOccupancyRate)}`}>
                        {Math.round(hospital.icuOccupancyRate)}%
                      </p>
                    </div>
                    <div className="text-center">
                      <p className="font-medium text-foreground">
                        ER: {hospital.availableEmergencyBeds}/{hospital.emergencyBeds}
                      </p>
                      <p className={`${getOccupancyColor(hospital.emergencyOccupancyRate)}`}>
                        {Math.round(hospital.emergencyOccupancyRate)}%
                      </p>
                    </div>
                    <div className="text-center">
                      <p className="font-medium text-foreground">
                        General:{" "}
                        {hospital.availableBeds -
                          hospital.availableIcuBeds -
                          hospital.availableEmergencyBeds}
                      </p>
                      <p className="text-muted-foreground">Available</p>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* Hospital Details */}
        <div className="space-y-4">
          {selectedHospital ? (
            <Card className="border-border">
              <CardHeader>
                <CardTitle className="text-xl font-serif">{selectedHospital.name}</CardTitle>
                <CardDescription>Detailed hospital information and capacity status</CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <p className="text-sm font-medium text-muted-foreground">Contact Information</p>
                    <div className="mt-2 space-y-1 text-sm">
                      <p>
                        <strong>Phone:</strong> {selectedHospital.phone}
                      </p>
                      <p>
                        <strong>Address:</strong> {selectedHospital.address}
                      </p>
                      <p>
                        <strong>Coordinates:</strong>{" "}
                        {selectedHospital.coordinates.lat}, {selectedHospital.coordinates.lng}
                      </p>
                    </div>
                  </div>
                  <div>
                    <p className="text-sm font-medium text-muted-foreground">Current Status</p>
                    <div className="mt-2 space-y-2">
                      <Badge className={getStatusColor(selectedHospital.status)}>
                        {selectedHospital.status}
                      </Badge>
                      <p className="text-xs text-muted-foreground">
                        Last updated: {new Date(selectedHospital.lastUpdated).toLocaleString()}
                      </p>
                    </div>
                  </div>
                </div>

                <div>
                  <p className="text-sm font-medium text-muted-foreground mb-3">Capacity Breakdown</p>
                  <div className="space-y-3">
                    <div className="flex items-center justify-between p-3 bg-card rounded-lg border border-border">
                      <div>
                        <p className="font-medium text-foreground">Total Beds</p>
                        <p className="text-sm text-muted-foreground">General + ICU + Emergency</p>
                      </div>
                      <div className="text-right">
                        <p className="text-lg font-bold text-foreground">
                          {selectedHospital.availableBeds}
                        </p>
                        <p className="text-sm text-muted-foreground">
                          of {selectedHospital.totalBeds} available
                        </p>
                      </div>
                    </div>

                    <div className="flex items-center justify-between p-3 bg-card rounded-lg border border-border">
                      <div>
                        <p className="font-medium text-foreground">ICU Beds</p>
                        <p className="text-sm text-muted-foreground">Critical care capacity</p>
                      </div>
                      <div className="text-right">
                        <p className="text-lg font-bold text-foreground">
                          {selectedHospital.availableIcuBeds}
                        </p>
                        <p className="text-sm text-muted-foreground">
                          of {selectedHospital.icuBeds} available
                        </p>
                      </div>
                    </div>

                    <div className="flex items-center justify-between p-3 bg-card rounded-lg border border-border">
                      <div>
                        <p className="font-medium text-foreground">Emergency Beds</p>
                        <p className="text-sm text-muted-foreground">Emergency department</p>
                      </div>
                      <div className="text-right">
                        <p className="text-lg font-bold text-foreground">
                          {selectedHospital.availableEmergencyBeds}
                        </p>
                        <p className="text-sm text-muted-foreground">
                          of {selectedHospital.emergencyBeds} available
                        </p>
                      </div>
                    </div>
                  </div>
                </div>

                <div className="flex gap-2 pt-4">
                  <Button size="sm" className="flex-1">
                    Contact Hospital
                  </Button>
                  <Button size="sm" variant="outline" className="flex-1 bg-transparent">
                    View Details
                  </Button>
                </div>
              </CardContent>
            </Card>
          ) : (
            <Card className="border-border">
              <CardContent className="flex items-center justify-center py-12">
                <div className="text-center">
                  <p className="text-muted-foreground mb-2">
                    Select a hospital to view detailed information
                  </p>
                  <p className="text-sm text-muted-foreground">
                    Click on any hospital card to see capacity details
                  </p>
                </div>
              </CardContent>
            </Card>
          )}
        </div>
      </div>
    </div>
  )
}
