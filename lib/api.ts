/**
 * CampusOrbit API Client
 * Centralized API helper with JWT auth header injection.
 */

const API_BASE = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:8000/api/v1'

function getAuthHeaders(): Record<string, string> {
  const token = typeof window !== 'undefined' ? localStorage.getItem('access_token') : null
  const headers: Record<string, string> = { 'Content-Type': 'application/json' }
  if (token) {
    headers['Authorization'] = `Bearer ${token}`
  }
  return headers
}

async function fetchAPI<T>(path: string, options: RequestInit = {}): Promise<T> {
  const url = `${API_BASE}${path}`
  const response = await fetch(url, {
    ...options,
    headers: {
      ...getAuthHeaders(),
      ...(options.headers || {}),
    },
  })

  if (response.status === 401) {
    // Try to refresh token
    const refreshed = await refreshAccessToken()
    if (refreshed) {
      // Retry with new token
      const retryResponse = await fetch(url, {
        ...options,
        headers: {
          ...getAuthHeaders(),
          ...(options.headers || {}),
        },
      })
      if (!retryResponse.ok) {
        throw new Error(`API error: ${retryResponse.status}`)
      }
      return retryResponse.json()
    }
    // Refresh failed, clear tokens
    if (typeof window !== 'undefined') {
      localStorage.removeItem('access_token')
      localStorage.removeItem('refresh_token')
    }
    throw new Error('Authentication expired')
  }

  if (!response.ok) {
    const errorData = await response.json().catch(() => ({}))
    throw new Error(errorData.detail || `API error: ${response.status}`)
  }

  return response.json()
}

async function refreshAccessToken(): Promise<boolean> {
  const refreshToken = typeof window !== 'undefined' ? localStorage.getItem('refresh_token') : null
  if (!refreshToken) return false

  try {
    const response = await fetch(`${API_BASE}/auth/refresh`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ refresh_token: refreshToken }),
    })
    if (!response.ok) return false
    const data = await response.json()
    localStorage.setItem('access_token', data.access_token)
    localStorage.setItem('refresh_token', data.refresh_token)
    return true
  } catch {
    return false
  }
}

// ─── Auth ───
export async function loginAPI(email: string, password: string) {
  const data = await fetchAPI<{ access_token: string; refresh_token: string }>('/auth/login', {
    method: 'POST',
    body: JSON.stringify({ email, password }),
  })
  localStorage.setItem('access_token', data.access_token)
  localStorage.setItem('refresh_token', data.refresh_token)
  return data
}

export async function registerAPI(payload: { email: string; name: string; password: string; role?: string }) {
  return fetchAPI('/auth/register', { method: 'POST', body: JSON.stringify(payload) })
}

export async function getCurrentUser() {
  return fetchAPI<any>('/auth/me')
}

// ─── Dashboard ───
export async function getDashboardStats() {
  return fetchAPI<any>('/dashboard/stats')
}

export async function getDashboardNotifications() {
  return fetchAPI<any[]>('/dashboard/notifications')
}

// ─── Users ───
export async function getUsers(role?: string) {
  const params = role ? `?role=${role}` : ''
  return fetchAPI<any[]>(`/users/${params}`)
}

export async function getUserProfile(userId: string) {
  return fetchAPI<any>(`/users/${userId}/profile`)
}

export async function updateUser(userId: string, data: any) {
  return fetchAPI<any>(`/users/${userId}`, { method: 'PUT', body: JSON.stringify(data) })
}

// ─── Courses ───
export async function getCourses() {
  return fetchAPI<any[]>('/courses/')
}

export async function getCourse(courseId: string) {
  return fetchAPI<any>(`/courses/${courseId}`)
}

export async function createCourse(data: any) {
  return fetchAPI<any>('/courses/', { method: 'POST', body: JSON.stringify(data) })
}

export async function getAssignments(courseId: string) {
  return fetchAPI<any[]>(`/courses/${courseId}/assignments`)
}

export async function createAssignment(courseId: string, data: any) {
  return fetchAPI<any>(`/courses/${courseId}/assignments`, { method: 'POST', body: JSON.stringify(data) })
}

export async function getGrades(courseId: string) {
  return fetchAPI<any[]>(`/courses/${courseId}/grades`)
}

export async function getMaterials(courseId: string) {
  return fetchAPI<any[]>(`/courses/${courseId}/materials`)
}

export async function getSyllabus(courseId: string) {
  return fetchAPI<any[]>(`/courses/${courseId}/syllabus`)
}

// ─── Fees ───
export async function getFees(studentId?: string, status?: string) {
  const params = new URLSearchParams()
  if (studentId) params.set('student_id', studentId)
  if (status) params.set('status', status)
  const qs = params.toString() ? `?${params.toString()}` : ''
  return fetchAPI<any[]>(`/fees/${qs}`)
}

export async function getFinancialKPIs() {
  return fetchAPI<any>('/fees/kpis')
}

export async function getFeeChartData() {
  return fetchAPI<any[]>('/fees/chart-data')
}

export async function getPaymentGateways() {
  return fetchAPI<any[]>('/fees/gateways')
}

// ─── Attendance ───
export async function getAttendance(studentId?: string, date?: string) {
  const params = new URLSearchParams()
  if (studentId) params.set('student_id', studentId)
  if (date) params.set('date', date)
  const qs = params.toString() ? `?${params.toString()}` : ''
  return fetchAPI<any[]>(`/attendance/${qs}`)
}

export async function markAttendance(data: { student_id: string; date: string; status: string }) {
  return fetchAPI<any>('/attendance/', { method: 'POST', body: JSON.stringify(data) })
}

export async function getAttendanceReport(studentId: string) {
  return fetchAPI<any>(`/attendance/report?student_id=${studentId}`)
}

export async function getBiometricRecords(teacherId?: string) {
  const params = teacherId ? `?teacher_id=${teacherId}` : ''
  return fetchAPI<any[]>(`/attendance/biometric${params}`)
}

// ─── Leads ───
export async function getLeads() {
  return fetchAPI<any[]>('/leads/')
}

export async function createLead(data: any) {
  return fetchAPI<any>('/leads/', { method: 'POST', body: JSON.stringify(data) })
}

export async function updateLead(leadId: string, data: any) {
  return fetchAPI<any>(`/leads/${leadId}`, { method: 'PUT', body: JSON.stringify(data) })
}

// ─── Campus ───
export async function getCampusNews() {
  return fetchAPI<any[]>('/campus/news')
}

export async function createCampusNews(data: any) {
  return fetchAPI<any>('/campus/news', { method: 'POST', body: JSON.stringify(data) })
}

export async function getCampusDirectory(role?: string) {
  const params = role ? `?role=${role}` : ''
  return fetchAPI<any[]>(`/campus/directory${params}`)
}

// ─── Inventory ───
export async function getInventory() {
  return fetchAPI<any[]>('/inventory/')
}

export async function createInventoryItem(data: any) {
  return fetchAPI<any>('/inventory/', { method: 'POST', body: JSON.stringify(data) })
}

// ─── Transport ───
export async function getBuses() {
  return fetchAPI<any[]>('/transport/buses')
}

// ─── Notifications ───
export async function getNotifications() {
  return fetchAPI<any[]>('/notifications/')
}

export async function markNotificationRead(notificationId: string) {
  return fetchAPI<any>(`/notifications/${notificationId}/read`, { method: 'PUT' })
}

// ─── Pricing ───
export async function getPricingPlans() {
  return fetchAPI<any[]>('/pricing/plans')
}

// ─── Marketplace ───
export async function getMarketplaceIntegrations() {
  return fetchAPI<any[]>('/marketplace/integrations')
}

// ─── Payments ───
export async function getRazorpayConfig() {
  return fetchAPI<{ payment_button_id: string; script_url: string }>('/payments/razorpay-config')
}

// ─── Substitutions ───
export async function getSubstitutions() {
  return fetchAPI<any[]>('/substitutions/')
}

// ─── Complaints ───
export async function getComplaints(status?: string) {
  const params = status ? `?status=${status}` : ''
  return fetchAPI<any[]>(`/complaints/${params}`)
}

export async function createComplaint(data: any) {
  return fetchAPI<any>('/complaints/', { method: 'POST', body: JSON.stringify(data) })
}
