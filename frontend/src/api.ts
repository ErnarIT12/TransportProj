export type RouteDto = {
  name: string
  startPoint: string
  endPoint: string
  distanceKm: number
}

export type BusDto = {
  plate: string
  routeId: number
  capacity: number
}

export type Route = RouteDto & { id: number }
export type Bus = BusDto & { id: number }
export type RouteLoad = {
  routeName: string
  busCount: number
  averageCapacity: number
}

export type DashboardMetrics = {
  routeCount: number
  busCount: number
  averageCapacity: number
  busiestRoute: RouteLoad | null
  routeLoads: RouteLoad[]
  topBusPlates: string[]
}

const BASE = '/api'

async function parseResponse<T>(response: Response): Promise<T> {
  if (!response.ok) {
    const text = await response.text()
    throw new Error(text || response.statusText)
  }
  return response.json() as Promise<T>
}

export function fetchRoutes(): Promise<Route[]> {
  return fetch(`${BASE}/routes`).then((response) => parseResponse<Route[]>(response))
}

export function fetchBuses(): Promise<Bus[]> {
  return fetch(`${BASE}/buses`).then((response) => parseResponse<Bus[]>(response))
}

export function fetchDashboard(): Promise<DashboardMetrics> {
  return fetch(`${BASE}/dashboard`).then((response) => parseResponse<DashboardMetrics>(response))
}

export function createRoute(dto: RouteDto): Promise<Route> {
  return fetch(`${BASE}/routes`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(dto),
  }).then((response) => parseResponse<Route>(response))
}

export function updateRoute(id: number, dto: RouteDto): Promise<Route> {
  return fetch(`${BASE}/routes/${id}`, {
    method: 'PUT',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(dto),
  }).then((response) => parseResponse<Route>(response))
}

export function deleteRoute(id: number): Promise<void> {
  return fetch(`${BASE}/routes/${id}`, { method: 'DELETE' }).then((response) => {
    if (!response.ok) {
      throw new Error('Unable to delete route')
    }
  })
}

export function createBus(dto: BusDto): Promise<Bus> {
  return fetch(`${BASE}/buses`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(dto),
  }).then((response) => parseResponse<Bus>(response))
}

export function updateBus(id: number, dto: BusDto): Promise<Bus> {
  return fetch(`${BASE}/buses/${id}`, {
    method: 'PUT',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(dto),
  }).then((response) => parseResponse<Bus>(response))
}

export function deleteBus(id: number): Promise<void> {
  return fetch(`${BASE}/buses/${id}`, { method: 'DELETE' }).then((response) => {
    if (!response.ok) {
      throw new Error('Unable to delete bus')
    }
  })
}
