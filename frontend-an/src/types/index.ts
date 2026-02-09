export interface Route {
  id: number;
  name: string;
  startPoint: string;
  endPoint: string;
  distanceKm: number;
}

export interface Bus {
  id: number;
  plate: string;
  routeId: number;
  capacity: number;
}

export interface RouteLoad {
  routeName: string;
  busCount: number;
  averageCapacity: number;
}

export interface DashboardMetrics {
  routeCount: number;
  busCount: number;
  averageCapacity: number;
  routeLoads: RouteLoad[];
  topBusPlates: string[];
}

export interface CreateRouteRequest {
  name: string;
  startPoint: string;
  endPoint: string;
  distanceKm: number;
}

export interface CreateBusRequest {
  plate: string;
  routeId: number;
  capacity: number;
}
