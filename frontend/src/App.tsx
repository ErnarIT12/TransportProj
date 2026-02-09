import type { FormEvent } from 'react'
import { useEffect, useMemo, useState } from 'react'
import type { Bus, BusDto, DashboardMetrics, Route, RouteDto } from './api'
import {
  createBus,
  createRoute,
  deleteBus,
  deleteRoute,
  fetchBuses,
  fetchDashboard,
  fetchRoutes,
  updateBus,
  updateRoute,
} from './api'
import './App.css'

type RouteFormState = {
  open: boolean
  mode: 'create' | 'edit'
  data: RouteDto & { id?: number }
  error: string | null
}

type BusFormState = {
  open: boolean
  mode: 'create' | 'edit'
  data: BusDto & { id?: number }
  error: string | null
}

type ConfirmState = {
  open: boolean
  type: 'route' | 'bus'
  id: number | null
  label: string
  onConfirm: (() => Promise<void>) | null
  error: string | null
}

const emptyRouteForm: RouteFormState = {
  open: false,
  mode: 'create',
  data: { name: '', startPoint: '', endPoint: '', distanceKm: 0 },
  error: null,
}

const emptyBusForm: BusFormState = {
  open: false,
  mode: 'create',
  data: { plate: '', routeId: 0, capacity: 40 },
  error: null,
}

const emptyConfirm: ConfirmState = {
  open: false,
  type: 'route',
  id: null,
  label: '',
  onConfirm: null,
  error: null,
}

function App() {
  const [routes, setRoutes] = useState<Route[]>([])
  const [buses, setBuses] = useState<Bus[]>([])
  const [metrics, setMetrics] = useState<DashboardMetrics | null>(null)
  const [loading, setLoading] = useState(true)
  const [notice, setNotice] = useState('Looking up the latest fleet snapshot...')
  const [routeForm, setRouteForm] = useState<RouteFormState>(emptyRouteForm)
  const [busForm, setBusForm] = useState<BusFormState>(emptyBusForm)
  const [confirm, setConfirm] = useState<ConfirmState>(emptyConfirm)
  const [search, setSearch] = useState('')

  const refreshAll = async () => {
    setLoading(true)
    setNotice('Refreshing data from backend...')
    try {
      const [routeData, busData, metricsData] = await Promise.all([
        fetchRoutes(),
        fetchBuses(),
        fetchDashboard(),
      ])
      setRoutes(routeData)
      setBuses(busData)
      setMetrics(metricsData)
      setNotice('Fleet data synchronized')
    } catch (error) {
      setNotice(`Unable to refresh: ${(error as Error).message}`)
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => {
    refreshAll()
  }, [])

  const filteredBuses = useMemo(() => {
    const needle = search.trim().toLowerCase()
    return needle ? buses.filter((bus) => bus.plate.toLowerCase().includes(needle)) : buses
  }, [buses, search])

  const busiestRouteLabel = metrics?.busiestRoute
    ? `${metrics.busiestRoute.routeName} · ${metrics.busiestRoute.busCount} buses`
    : 'awaiting data'

  const openRouteForm = (mode: RouteFormState['mode'], route?: Route) => {
    setRouteForm({
      open: true,
      mode,
      data: route
        ? { ...route }
        : { name: '', startPoint: '', endPoint: '', distanceKm: 0 },
      error: null,
    })
  }

  const openBusForm = (mode: BusFormState['mode'], bus?: Bus) => {
    setBusForm({
      open: true,
      mode,
      data: bus
        ? { ...bus }
        : { plate: '', routeId: routes[0]?.id ?? 0, capacity: 40 },
      error: null,
    })
  }

  const handleRouteSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    setRouteForm((prev) => ({ ...prev, error: null }))
    try {
      const payload: RouteDto = {
        name: routeForm.data.name,
        startPoint: routeForm.data.startPoint,
        endPoint: routeForm.data.endPoint,
        distanceKm: routeForm.data.distanceKm,
      }
      if (routeForm.mode === 'create') {
        await createRoute(payload)
      } else if (routeForm.data.id != null) {
        await updateRoute(routeForm.data.id, payload)
      }
      setRouteForm(emptyRouteForm)
      await refreshAll()
    } catch (error) {
      setRouteForm((prev) => ({ ...prev, error: (error as Error).message }))
    }
  }

  const handleBusSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    setBusForm((prev) => ({ ...prev, error: null }))
    try {
      const payload: BusDto = {
        plate: busForm.data.plate,
        routeId: busForm.data.routeId,
        capacity: busForm.data.capacity,
      }
      if (busForm.mode === 'create') {
        await createBus(payload)
      } else if (busForm.data.id != null) {
        await updateBus(busForm.data.id, payload)
      }
      setBusForm(emptyBusForm)
      await refreshAll()
    } catch (error) {
      setBusForm((prev) => ({ ...prev, error: (error as Error).message }))
    }
  }

  const openDelete = (type: 'route' | 'bus', id: number, label: string, confirmFn: () => Promise<void>) => {
    setConfirm({
      open: true,
      type,
      id,
      label,
      onConfirm: async () => {
        try {
          await confirmFn()
          setConfirm(emptyConfirm)
          await refreshAll()
        } catch (error) {
          setConfirm((prev) => ({ ...prev, error: (error as Error).message }))
        }
      },
      error: null,
    })
  }

  const closeConfirm = () => setConfirm(emptyConfirm)

  return (
    <main className="dashboard-shell">
      <div className="gradient-blob blob-one" aria-hidden />
      <div className="gradient-blob blob-two" aria-hidden />
      <header className="hero">
        <p className="eyebrow">Rahat Transport · Fleet intelligence</p>
        <h1>Route health & dashboard control</h1>
        <p className="hero-subtitle">
          Metrics and direct CRUD controls live side-by-side. Use the forms to seed new routes and buses, then observe how the stats update instantly.
        </p>
      </header>

      <section className="stat-grid">
        {[
          { label: 'Routes managed', value: metrics ? metrics.routeCount : '—', tone: 'cool' },
          { label: 'Active buses', value: metrics ? metrics.busCount : '—', tone: 'warm' },
          {
            label: 'Avg. capacity',
            value: metrics ? `${metrics.averageCapacity.toFixed(1)} seats` : '—',
            tone: 'neutral',
          },
          { label: 'Busiest corridor', value: busiestRouteLabel, tone: 'accent' },
        ].map((card) => (
          <article className={`stat-card ${card.tone}`} key={card.label}>
            <p>{card.label}</p>
            <h2>{card.value}</h2>
          </article>
        ))}
      </section>

      <section className="panels">
        <div className="panel route-panel">
          <div className="panel-header">
            <div>
              <p>Route performance</p>
              <h3>Fleet load breakdown</h3>
            </div>
            <span className="pulse-dot" />
          </div>
          <div className="route-bars">
            {metrics?.routeLoads.map((load) => (
              <div className="route-bar" key={load.routeName}>
                <div className="route-info">
                  <p>{load.routeName}</p>
                  <span>
                    {load.busCount} buses · {load.averageCapacity.toFixed(0)} avg seats
                  </span>
                </div>
                <div className="bar">
                  <div className="fill" style={{ width: `${Math.min(95, load.busCount * 12)}%` }} />
                </div>
              </div>
            ))}
            {!metrics?.routeLoads.length && (
              <p className="empty-state">No route data available yet.</p>
            )}
          </div>
          <div className="panel-footer">
            <button className="ghost" onClick={() => openRouteForm('create')}>
              Add route
            </button>
            <p className="footer-note">Changes update the dashboard instantly.</p>
          </div>
        </div>

        <div className="panel fleet-panel">
          <div className="panel-header">
            <div>
              <p>Top vehicles</p>
              <h3>High-capacity heroes</h3>
            </div>
          </div>
          <div className="chips">
            {metrics?.topBusPlates.map((plate) => (
              <span className="chip" key={plate}>
                {plate}
              </span>
            ))}
            {!metrics && <span className="chip muted">Syncing...</span>}
          </div>

          <div className="search-row">
            <label htmlFor="bus-search">Filter buses by plate</label>
            <input
              id="bus-search"
              type="search"
              value={search}
              onChange={(event) => setSearch(event.target.value)}
              placeholder="e.g., BT-101"
            />
          </div>

          <div className="table-wrapper">
            <table>
              <thead>
                <tr>
                  <th>Plate</th>
                  <th>Route</th>
                  <th>Capacity</th>
                  <th>Actions</th>
                </tr>
              </thead>
              <tbody>
                {filteredBuses.map((bus) => {
                  const route = routes.find((routeItem) => routeItem.id === bus.routeId)
                  return (
                    <tr key={bus.id}>
                      <td>{bus.plate}</td>
                      <td>{route ? route.name : `Route ${bus.routeId}`}</td>
                      <td>{bus.capacity}</td>
                      <td className="actions">
                        <button className="link" onClick={() => openBusForm('edit', bus)}>
                          Edit
                        </button>
                        <button
                          className="link danger"
                          onClick={() =>
                            openDelete('bus', bus.id, bus.plate, () => deleteBus(bus.id))
                          }
                        >
                          Delete
                        </button>
                      </td>
                    </tr>
                  )
                })}
                {!filteredBuses.length && (
                  <tr>
                    <td colSpan={4} className="empty-state">
                      No buses match the filter.
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>
          <div className="panel-footer">
            <button className="ghost" onClick={() => openBusForm('create')}>
              Add bus
            </button>
            <p className="footer-note">CRUD buttons are tied to `/api/buses`.</p>
          </div>
        </div>
      </section>

      <section className="crud-section">
        <div className="crud-panel">
          <div className="crud-header">
            <h3>Routes</h3>
            <p>Review and maintain master data.</p>
          </div>
          <div className="table-wrapper full">
            <table>
              <thead>
                <tr>
                  <th>Name</th>
                  <th>Start</th>
                  <th>End</th>
                  <th>Distance</th>
                  <th>Actions</th>
                </tr>
              </thead>
              <tbody>
                {routes.map((route) => (
                  <tr key={route.id}>
                    <td>{route.name}</td>
                    <td>{route.startPoint}</td>
                    <td>{route.endPoint}</td>
                    <td>{route.distanceKm} km</td>
                    <td className="actions">
                      <button className="link" onClick={() => openRouteForm('edit', route)}>
                        Edit
                      </button>
                      <button
                        className="link danger"
                        onClick={() =>
                          openDelete('route', route.id, route.name, () => deleteRoute(route.id))
                        }
                      >
                        Delete
                      </button>
                    </td>
                  </tr>
                ))}
                {!routes.length && (
                  <tr>
                    <td colSpan={5} className="empty-state">
                      No routes defined yet.
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>
        </div>
      </section>

      <footer className="footer">
        <p className="notice">{notice}</p>
        {loading && <span className="shimmer" aria-hidden />}
      </footer>

      <Modal open={routeForm.open} title={routeForm.mode === 'create' ? 'Create route' : 'Update route'} onClose={() => setRouteForm(emptyRouteForm)}>
        <form onSubmit={handleRouteSubmit}>
          <label>
            Name
            <input
              value={routeForm.data.name}
              onChange={(event) =>
                setRouteForm((prev) => ({ ...prev, data: { ...prev.data, name: event.target.value } }))
              }
              required
            />
          </label>
          <label>
            Start point
            <input
              value={routeForm.data.startPoint}
              onChange={(event) =>
                setRouteForm((prev) => ({
                  ...prev,
                  data: { ...prev.data, startPoint: event.target.value },
                }))
              }
              required
            />
          </label>
          <label>
            End point
            <input
              value={routeForm.data.endPoint}
              onChange={(event) =>
                setRouteForm((prev) => ({
                  ...prev,
                  data: { ...prev.data, endPoint: event.target.value },
                }))
              }
              required
            />
          </label>
          <label>
            Distance (km)
            <input
              type="number"
              min="1"
              value={routeForm.data.distanceKm}
              onChange={(event) =>
                setRouteForm((prev) => ({
                  ...prev,
                  data: { ...prev.data, distanceKm: Number(event.target.value) },
                }))
              }
              required
            />
          </label>
          {routeForm.error && <p className="form-error">{routeForm.error}</p>}
          <button type="submit" className="primary" disabled={loading}>
            {routeForm.mode === 'create' ? 'Create' : 'Update'} route
          </button>
        </form>
      </Modal>

      <Modal open={busForm.open} title={busForm.mode === 'create' ? 'Create bus' : 'Update bus'} onClose={() => setBusForm(emptyBusForm)}>
        <form onSubmit={handleBusSubmit}>
          <label>
            Plate
            <input
              value={busForm.data.plate}
              onChange={(event) =>
                setBusForm((prev) => ({ ...prev, data: { ...prev.data, plate: event.target.value } }))
              }
              required
            />
          </label>
          <label>
            Route
            <select
              value={busForm.data.routeId}
              onChange={(event) =>
                setBusForm((prev) => ({
                  ...prev,
                  data: { ...prev.data, routeId: Number(event.target.value) },
                }))
              }
              required
            >
              <option value={0}>Select a route</option>
              {routes.map((route) => (
                <option key={route.id} value={route.id}>
                  {route.name}
                </option>
              ))}
            </select>
          </label>
          <label>
            Capacity
            <input
              type="number"
              min="1"
              value={busForm.data.capacity}
              onChange={(event) =>
                setBusForm((prev) => ({
                  ...prev,
                  data: { ...prev.data, capacity: Number(event.target.value) },
                }))
              }
              required
            />
          </label>
          {busForm.error && <p className="form-error">{busForm.error}</p>}
          <button type="submit" className="primary" disabled={loading}>
            {busForm.mode === 'create' ? 'Create' : 'Update'} bus
          </button>
        </form>
      </Modal>

      <ConfirmDialog open={confirm.open} onClose={closeConfirm} error={confirm.error}>
        <p>
          Are you sure you want to delete {confirm.type} "<strong>{confirm.label}</strong>"?
        </p>
        <div className="dialog-actions">
          <button className="ghost" onClick={closeConfirm}>
            Cancel
          </button>
          <button
            className="primary danger"
            onClick={() => confirm.onConfirm?.()}
            disabled={!confirm.onConfirm}
          >
            Delete
          </button>
        </div>
      </ConfirmDialog>
    </main>
  )
}

type ModalProps = {
  open: boolean
  title: string
  children: React.ReactNode
  onClose: () => void
}

function Modal({ open, title, children, onClose }: ModalProps) {
  if (!open) return null
  return (
    <div className="modal-backdrop" role="dialog" aria-modal="true">
      <div className="modal-card">
        <div className="modal-header">
          <h3>{title}</h3>
          <button className="close" onClick={onClose}>
            ×
          </button>
        </div>
        <div className="modal-content">{children}</div>
      </div>
    </div>
  )
}

type ConfirmProps = {
  open: boolean
  onClose: () => void
  children: React.ReactNode
  error: string | null
}

function ConfirmDialog({ open, onClose, children, error }: ConfirmProps) {
  if (!open) return null
  return (
    <div className="modal-backdrop" role="dialog" aria-modal="true">
      <div className="modal-card">
        <div className="modal-header">
          <h3>Confirm delete</h3>
          <button className="close" onClick={onClose}>
            ×
          </button>
        </div>
        <div className="modal-content">
          {children}
          {error && <p className="form-error">{error}</p>}
        </div>
      </div>
    </div>
  )
}

export default App
