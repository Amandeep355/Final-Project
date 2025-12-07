-- =============================================
-- 1. HOSPITALS (KEEP ACTIVE - Required for FKs)
-- =============================================
INSERT INTO hospitals (id, name, address, phone, email, license_number, total_beds, icu_beds, emergency_beds, max_opd_capacity) VALUES
('550e8400-e29b-41d4-a716-446655440001', 'City General Hospital', '123 GS Road, Paltan Bazaar, Guwahati', '+91-361-2220101', 'admin@citygeneral.com', 'ASM-HOSP-001', 200, 20, 15, 120),
('550e8400-e29b-41d4-a716-446655440002', 'Metro Medical Center', '456 MG Road, Ganeshguri, Guwahati', '+91-361-2220102', 'info@metromedical.com', 'ASM-HOSP-002', 150, 15, 12, 100),
('550e8400-e29b-41d4-a716-446655440003', 'Regional Specialty Hospital', '789 Zoo Road, Tiniali, Guwahati', '+91-361-2220103', 'contact@regionalspecialty.com', 'ASM-HOSP-003', 300, 25, 20, 180);

-- =============================================
-- 2. USERS (ADMINS ONLY - Indian Names)
-- =============================================
INSERT INTO users (id, email, password_hash, role, first_name, last_name, phone, hospital_id) VALUES
-- Hospital Admins (Fixed credentials for login)
('550e8400-e29b-41d4-a716-446655440101', 'admin@citygeneral.com', '$2b$10$example_hash_1', 'hospital_admin', 'Rajesh', 'Verma', '+91-98765-43210', '550e8400-e29b-41d4-a716-446655440001'),
('550e8400-e29b-41d4-a716-446655440102', 'admin@metromedical.com', '$2b$10$example_hash_2', 'hospital_admin', 'Priya', 'Reddy', '+91-98765-43211', '550e8400-e29b-41d4-a716-446655440002'),
-- City Authority
('550e8400-e29b-41d4-a716-446655440401', 'authority@guwahati.gov', '$2b$10$example_hash_9', 'city_authority', 'Amitabh', 'Das', '+91-98765-43212', NULL);

-- =============================================
-- 3. DEPARTMENTS (KEEP ACTIVE - Required for FKs)
-- =============================================
INSERT INTO departments (id, hospital_id, name, description) VALUES
('550e8400-e29b-41d4-a716-446655440501', '550e8400-e29b-41d4-a716-446655440001', 'Cardiology', 'Heart and cardiovascular care'),
('550e8400-e29b-41d4-a716-446655440502', '550e8400-e29b-41d4-a716-446655440001', 'Emergency', 'Emergency medical services'),
('550e8400-e29b-41d4-a716-446655440503', '550e8400-e29b-41d4-a716-446655440001', 'Orthopedics', 'Bone and joint care'),
('550e8400-e29b-41d4-a716-446655440504', '550e8400-e29b-41d4-a716-446655440002', 'Pediatrics', 'Children healthcare'),
('550e8400-e29b-41d4-a716-446655440505', '550e8400-e29b-41d4-a716-446655440002', 'Neurology', 'Brain and nervous system care');


-- =============================================
-- BELOW IS COMMENTED OUT (Handled by Faker Script)
-- =============================================

/*
-- Insert doctors (Old Hardcoded Data - COMMENTED OUT)
INSERT INTO doctors (id, user_id, hospital_id, department_id, specialization, license_number, max_patients_per_day, consultation_fee) VALUES
('550e8400-e29b-41d4-a716-446655440601', '550e8400-e29b-41d4-a716-446655440201', '550e8400-e29b-41d4-a716-446655440001', '550e8400-e29b-41d4-a716-446655440501', 'Cardiology', 'DOC001', 12, 150.00),
('550e8400-e29b-41d4-a716-446655440602', '550e8400-e29b-41d4-a716-446655440202', '550e8400-e29b-41d4-a716-446655440001', '550e8400-e29b-41d4-a716-446655440502', 'Emergency Medicine', 'DOC002', 20, 200.00),
('550e8400-e29b-41d4-a716-446655440603', '550e8400-e29b-41d4-a716-446655440203', '550e8400-e29b-41d4-a716-446655440002', '550e8400-e29b-41d4-a716-446655440504', 'Pediatrics', 'DOC003', 15, 120.00);

-- Insert patients (Old Hardcoded Data - COMMENTED OUT)
INSERT INTO patients (id, user_id, patient_id, first_name, last_name, date_of_birth, gender, phone, email, address, emergency_contact_name, emergency_contact_phone, blood_group) VALUES
('550e8400-e29b-41d4-a716-446655440701', '550e8400-e29b-41d4-a716-446655440301', 'PAT001', 'John', 'Smith', '1978-05-15', 'Male', '+1-555-3001', 'john.smith@email.com', '123 Oak St, Metro City', 'Jane Smith', '+1-555-3011', 'O+'),
('550e8400-e29b-41d4-a716-446655440702', '550e8400-e29b-41d4-a716-446655440302', 'PAT002', 'Maria', 'Garcia', '1991-08-22', 'Female', '+1-555-3002', 'maria.garcia@email.com', '456 Pine Ave, Metro City', 'Carlos Garcia', '+1-555-3012', 'A+'),
('550e8400-e29b-41d4-a716-446655440703', '550e8400-e29b-41d4-a716-446655440303', 'PAT003', 'Robert', 'Wilson', '1956-12-03', 'Male', '+1-555-3003', 'robert.wilson@email.com', '789 Elm Dr, Metro City', 'Mary Wilson', '+1-555-3013', 'B+');

-- Insert beds (Old Hardcoded Data - COMMENTED OUT)
INSERT INTO beds (id, hospital_id, bed_number, bed_type, ward, floor, is_occupied, patient_id, admission_date) VALUES
('550e8400-e29b-41d4-a716-446655440801', '550e8400-e29b-41d4-a716-446655440001', 'ICU-01', 'ICU', 'ICU Ward', 2, false, NULL, NULL),
('550e8400-e29b-41d4-a716-446655440802', '550e8400-e29b-41d4-a716-446655440001', 'ICU-02', 'ICU', 'ICU Ward', 2, true, '550e8400-e29b-41d4-a716-446655440702', '2024-01-15 10:30:00'),
('550e8400-e29b-41d4-a716-446655440803', '550e8400-e29b-41d4-a716-446655440001', 'GEN-101', 'General', 'General Ward A', 1, false, NULL, NULL),
('550e8400-e29b-41d4-a716-446655440804', '550e8400-e29b-41d4-a716-446655440001', 'GEN-102', 'General', 'General Ward A', 1, true, '550e8400-e29b-41d4-a716-446655440703', '2024-01-18 14:15:00'),
('550e8400-e29b-41d4-a716-446655440805', '550e8400-e29b-41d4-a716-446655440001', 'ER-01', 'Emergency', 'Emergency Ward', 1, false, NULL, NULL);

-- Insert sample inventory (Old Hardcoded Data - COMMENTED OUT)
INSERT INTO inventory (id, hospital_id, item_name, category, description, current_stock, min_stock_level, max_stock_level, unit, unit_cost, supplier, expiry_date, last_restocked_date) VALUES
('550e8400-e29b-41d4-a716-446655440901', '550e8400-e29b-41d4-a716-446655440001', 'Paracetamol 500mg', 'Medicine', 'Pain relief medication', 150, 100, 500, 'tablets', 0.50, 'PharmaCorp', '2024-12-31', '2024-01-10'),
('550e8400-e29b-41d4-a716-446655440902', '550e8400-e29b-41d4-a716-446655440001', 'Surgical Masks', 'Supplies', 'Disposable surgical masks', 45, 100, 1000, 'pieces', 0.25, 'MedSupply Inc', NULL, '2024-01-08'),
('550e8400-e29b-41d4-a716-446655440903', '550e8400-e29b-41d4-a716-446655440001', 'Blood Pressure Monitor', 'Equipment', 'Digital BP monitoring device', 8, 5, 15, 'units', 150.00, 'MedTech Solutions', NULL, '2024-01-05'),
('550e8400-e29b-41d4-a716-446655440904', '550e8400-e29b-41d4-a716-446655440001', 'Insulin Injection', 'Medicine', 'Diabetes medication', 25, 50, 200, 'vials', 45.00, 'DiabetesCare Ltd', '2024-06-30', '2024-01-12');

-- Insert sample appointments (Old Hardcoded Data - COMMENTED OUT)
INSERT INTO appointments (id, hospital_id, patient_id, doctor_id, appointment_date, appointment_time, status, appointment_type, queue_position, estimated_wait_time) VALUES
('550e8400-e29b-41d4-a716-446655441001', '550e8400-e29b-41d4-a716-446655440001', '550e8400-e29b-41d4-a716-446655440701', '550e8400-e29b-41d4-a716-446655440601', '2024-01-20', '10:30:00', 'Scheduled', 'Consultation', 3, 45),
('550e8400-e29b-41d4-a716-446655441002', '550e8400-e29b-41d4-a716-446655440001', '550e8400-e29b-41d4-a716-446655440703', '550e8400-e29b-41d4-a716-446655440601', '2024-01-20', '14:00:00', 'In Progress', 'Follow-up', 1, 0),
('550e8400-e29b-41d4-a716-446655441003', '550e8400-e29b-41d4-a716-446655440002', '550e8400-e29b-41d4-a716-446655440702', '550e8400-e29b-41d4-a716-446655440603', '2024-01-21', '09:00:00', 'Scheduled', 'Consultation', 1, 15);

-- Insert OPD queue entries (Old Hardcoded Data - COMMENTED OUT)
INSERT INTO opd_queue (id, hospital_id, appointment_id, queue_date, queue_position, estimated_wait_time, status) VALUES
('550e8400-e29b-41d4-a716-446655441101', '550e8400-e29b-41d4-a716-446655440001', '550e8400-e29b-41d4-a716-446655441001', '2024-01-20', 3, 45, 'Waiting'),
('550e8400-e29b-41d4-a716-446655441102', '550e8400-e29b-41d4-a716-446655440001', '550e8400-e29b-41d4-a716-446655441002', '2024-01-20', 1, 0, 'In Progress'),
('550e8400-e29b-41d4-a716-446655441103', '550e8400-e29b-41d4-a716-446655440002', '550e8400-e29b-41d4-a716-446655441003', '2024-01-21', 1, 15, 'Waiting');

-- Insert sample admissions (Old Hardcoded Data - COMMENTED OUT)
INSERT INTO admissions (id, hospital_id, patient_id, bed_id, admitting_doctor_id, admission_date, admission_type, diagnosis, treatment_plan, status) VALUES
('550e8400-e29b-41d4-a716-446655441201', '550e8400-e29b-41d4-a716-446655440001', '550e8400-e29b-41d4-a716-446655440702', '550e8400-e29b-41d4-a716-446655440802', '550e8400-e29b-41d4-a716-446655440602', '2024-01-15 10:30:00', 'Emergency', 'Acute chest pain, suspected MI', 'Cardiac monitoring, medication, observation', 'Active'),
('550e8400-e29b-41d4-a716-446655441202', '550e8400-e29b-41d4-a716-446655440001', '550e8400-e29b-41d4-a716-446655440703', '550e8400-e29b-41d4-a716-446655440804', '550e8400-e29b-41d4-a716-446655440601', '2024-01-18 14:15:00', 'Regular', 'Hypertension management', 'Blood pressure monitoring, lifestyle counseling', 'Active');

-- Insert city hospital stats (Old Hardcoded Data - COMMENTED OUT)
INSERT INTO city_hospital_stats (hospital_id, stat_date, total_beds, occupied_beds, icu_beds, occupied_icu_beds, emergency_beds, occupied_emergency_beds, opd_appointments, opd_completed, average_wait_time) VALUES
('550e8400-e29b-41d4-a716-446655440001', '2024-01-20', 200, 155, 20, 17, 15, 7, 85, 72, 35),
('550e8400-e29b-41d4-a716-446655440002', '2024-01-20', 150, 118, 15, 10, 12, 8, 67, 58, 28),
('550e8400-e29b-41d4-a716-446655440003', '2024-01-20', 300, 222, 25, 18, 20, 8, 142, 128, 42);
*/