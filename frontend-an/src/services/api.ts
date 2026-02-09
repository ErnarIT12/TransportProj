import type { Route, Bus, DashboardMetrics, CreateRouteRequest, CreateBusRequest } from '@/types';

const API_BASE_URL = '/api';

async function fetchWithErrorHandling<T>(url: string, options?: RequestInit): Promise<T> {
  const response = await fetch(url, options);
  
  if (!response.ok) {
    const errorText = await response.text().catch(() => 'Unknown error');
    throw new Error(`HTTP ${response.status}: ${errorText}`);
  }
  
  return response.json();
}

// Dashboard API
export async function fetchDashboardMetrics(): Promise<DashboardMetrics> {
  return fetchWithErrorHandling<DashboardMetrics>(`${API_BASE_URL}/dashboard`);
}

// Routes API
export async function fetchRoutes(): Promise<Route[]> {
  return fetchWithErrorHandling<Route[]>(`${API_BASE_URL}/routes`);
}

export async function createRoute(route: CreateRouteRequest): Promise<Route> {
  return fetchWithErrorHandling<Route>(`${API_BASE_URL}/routes`, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
    },
    body: JSON.stringify(route),
  });
}

export async function updateRoute(id: number, route: CreateRouteRequest): Promise<Route> {
  return fetchWithErrorHandling<Route>(`${API_BASE_URL}/routes/${id}`, {
    method: 'PUT',
    headers: {
      'Content-Type': 'application/json',
    },
    body: JSON.stringify(route),
  });
}

export async function deleteRoute(id: number): Promise<void> {
  const response = await fetch(`${API_BASE_URL}/routes/${id}`, {
    method: 'DELETE',
  });
  
  if (!response.ok) {
    const errorText = await response.text().catch(() => 'Unknown error');
    throw new Error(`HTTP ${response.status}: ${errorText}`);
  }
}

// Buses API
export async function fetchBuses(): Promise<Bus[]> {
  return fetchWithErrorHandling<Bus[]>(`${API_BASE_URL}/buses`);
}

export async function createBus(bus: CreateBusRequest): Promise<Bus> {
  return fetchWithErrorHandling<Bus>(`${API_BASE_URL}/buses`, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
    },
    body: JSON.stringify(bus),
  });
}

export async function updateBus(id: number, bus: CreateBusRequest): Promise<Bus> {
  return fetchWithErrorHandling<Bus>(`${API_BASE_URL}/buses/${id}`, {
    method: 'PUT',
    headers: {
      'Content-Type': 'application/json',
    },
    body: JSON.stringify(bus),
  });
}

export async function deleteBus(id: number): Promise<void> {
  const response = await fetch(`${API_BASE_URL}/buses/${id}`, {
    method: 'DELETE',
  });
  
  if (!response.ok) {
    const errorText = await response.text().catch(() => 'Unknown error');
    throw new Error(`HTTP ${response.status}: ${errorText}`);
  }
}
