import { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Skeleton } from '@/components/ui/skeleton';
import { Alert, AlertDescription } from '@/components/ui/alert';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from '@/components/ui/dialog';
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/components/ui/table';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu';
import { Badge } from '@/components/ui/badge';
import { 
  Plus, 
  MoreVertical, 
  Edit2, 
  Trash2, 
  Bus,
  AlertCircle,
  Search,
  Users,
  Route
} from 'lucide-react';
import type { Bus as BusType, Route as RouteType, CreateBusRequest } from '@/types';
import { fetchBuses, fetchRoutes, createBus, updateBus, deleteBus } from '@/services/api';
import { FadeIn } from '@/components/animations';

export function BusManagement() {
  const [buses, setBuses] = useState<BusType[]>([]);
  const [routes, setRoutes] = useState<RouteType[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [searchTerm, setSearchTerm] = useState('');
  
  // Dialog states
  const [isCreateDialogOpen, setIsCreateDialogOpen] = useState(false);
  const [isEditDialogOpen, setIsEditDialogOpen] = useState(false);
  const [isDeleteDialogOpen, setIsDeleteDialogOpen] = useState(false);
  const [selectedBus, setSelectedBus] = useState<BusType | null>(null);
  
  // Form state
  const [formData, setFormData] = useState<CreateBusRequest>({
    plate: '',
    routeId: 0,
    capacity: 0,
  });
  const [formErrors, setFormErrors] = useState<Partial<Record<keyof CreateBusRequest, string>>>({});
  const [submitting, setSubmitting] = useState(false);

  useEffect(() => {
    loadData();
  }, []);

  const loadData = async () => {
    try {
      setLoading(true);
      setError(null);
      const [busesData, routesData] = await Promise.all([
        fetchBuses(),
        fetchRoutes()
      ]);
      setBuses(busesData);
      setRoutes(routesData);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to load data');
    } finally {
      setLoading(false);
    }
  };

  const validateForm = (): boolean => {
    const errors: Partial<Record<keyof CreateBusRequest, string>> = {};
    
    if (!formData.plate.trim()) {
      errors.plate = 'License plate is required';
    }
    if (formData.routeId <= 0) {
      errors.routeId = 'Route is required';
    }
    if (formData.capacity <= 0) {
      errors.capacity = 'Capacity must be greater than 0';
    }
    
    setFormErrors(errors);
    return Object.keys(errors).length === 0;
  };

  const handleCreate = async () => {
    if (!validateForm()) return;
    
    try {
      setSubmitting(true);
      await createBus(formData);
      setIsCreateDialogOpen(false);
      resetForm();
      await loadData();
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to create bus');
    } finally {
      setSubmitting(false);
    }
  };

  const handleUpdate = async () => {
    if (!validateForm() || !selectedBus) return;
    
    try {
      setSubmitting(true);
      await updateBus(selectedBus.id, formData);
      setIsEditDialogOpen(false);
      setSelectedBus(null);
      resetForm();
      await loadData();
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to update bus');
    } finally {
      setSubmitting(false);
    }
  };

  const handleDelete = async () => {
    if (!selectedBus) return;
    
    try {
      setSubmitting(true);
      await deleteBus(selectedBus.id);
      setIsDeleteDialogOpen(false);
      setSelectedBus(null);
      await loadData();
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to delete bus');
    } finally {
      setSubmitting(false);
    }
  };

  const openEditDialog = (bus: BusType) => {
    setSelectedBus(bus);
    setFormData({
      plate: bus.plate,
      routeId: bus.routeId,
      capacity: bus.capacity,
    });
    setIsEditDialogOpen(true);
  };

  const openDeleteDialog = (bus: BusType) => {
    setSelectedBus(bus);
    setIsDeleteDialogOpen(true);
  };

  const resetForm = () => {
    setFormData({
      plate: '',
      routeId: 0,
      capacity: 0,
    });
    setFormErrors({});
  };

  const getRouteName = (routeId: number) => {
    const route = routes.find(r => r.id === routeId);
    return route ? route.name : 'Unknown Route';
  };

  const filteredBuses = buses.filter(bus =>
    bus.plate.toLowerCase().includes(searchTerm.toLowerCase()) ||
    getRouteName(bus.routeId).toLowerCase().includes(searchTerm.toLowerCase())
  );

  if (loading) {
    return <BusManagementSkeleton />;
  }

  return (
    <div className="space-y-6 p-6">
      {/* Header */}
      <FadeIn direction="down">
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
          <div>
            <h1 className="text-3xl font-bold tracking-tight flex items-center gap-2">
              <Bus className="h-8 w-8" />
              Bus Management
            </h1>
            <p className="text-muted-foreground mt-1">
              Manage buses and their assignments
            </p>
          </div>
          <Dialog open={isCreateDialogOpen} onOpenChange={setIsCreateDialogOpen}>
            <DialogTrigger asChild>
              <motion.div
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
              >
                <Button className="gap-2">
                  <Plus className="h-4 w-4" />
                  Add Bus
                </Button>
              </motion.div>
            </DialogTrigger>
            <DialogContent className="sm:max-w-[500px]">
              <DialogHeader>
                <DialogTitle>Create New Bus</DialogTitle>
                <DialogDescription>
                  Add a new bus to the fleet.
                </DialogDescription>
              </DialogHeader>
              <BusForm 
                formData={formData} 
                setFormData={setFormData} 
                errors={formErrors}
                routes={routes}
              />
              <DialogFooter>
                <Button 
                  variant="outline" 
                  onClick={() => {
                    setIsCreateDialogOpen(false);
                    resetForm();
                  }}
                >
                  Cancel
                </Button>
                <Button onClick={handleCreate} disabled={submitting}>
                  {submitting ? 'Creating...' : 'Create Bus'}
                </Button>
              </DialogFooter>
            </DialogContent>
          </Dialog>
        </div>
      </FadeIn>

      {/* Error Alert */}
      <AnimatePresence>
        {error && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
          >
            <Alert variant="destructive">
              <AlertCircle className="h-4 w-4" />
              <AlertDescription>
                {error}
                <motion.button 
                  onClick={() => setError(null)}
                  className="ml-2 underline hover:no-underline"
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                >
                  Dismiss
                </motion.button>
              </AlertDescription>
            </Alert>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Buses Table */}
      <FadeIn delay={0.2}>
        <Card>
          <CardHeader>
            <div className="flex items-center justify-between">
              <CardTitle>All Buses</CardTitle>
              <motion.div 
                className="relative w-[300px]"
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.3 }}
              >
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                <Input
                  placeholder="Search buses..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="pl-9"
                />
              </motion.div>
            </div>
          </CardHeader>
          <CardContent>
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>License Plate</TableHead>
                  <TableHead>Assigned Route</TableHead>
                  <TableHead className="text-right">Capacity</TableHead>
                  <TableHead className="w-[50px]"></TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                <AnimatePresence mode="wait">
                  {filteredBuses.length > 0 ? (
                    filteredBuses.map((bus, index) => (
                      <motion.tr 
                        key={bus.id}
                        initial={{ opacity: 0, y: 10 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: -10 }}
                        transition={{ 
                          duration: 0.3, 
                          delay: index * 0.05 
                        }}
                        whileHover={{ backgroundColor: 'hsl(var(--muted))' }}
                        className="border-b"
                      >
                        <TableCell className="font-medium">
                          <div className="flex items-center gap-2">
                            <Badge variant="outline" className="font-mono">
                              #{bus.id}
                            </Badge>
                            <div className="flex items-center gap-2">
                              <motion.div
                                whileHover={{ rotate: 10 }}
                                transition={{ type: 'spring', stiffness: 300 }}
                              >
                                <Bus className="h-4 w-4 text-blue-500" />
                              </motion.div>
                              {bus.plate}
                            </div>
                          </div>
                        </TableCell>
                        <TableCell>
                          <div className="flex items-center gap-2">
                            <Route className="h-3 w-3 text-green-500" />
                            <span className="text-sm">{getRouteName(bus.routeId)}</span>
                          </div>
                        </TableCell>
                        <TableCell className="text-right">
                          <Badge variant="secondary" className="gap-1">
                            <Users className="h-3 w-3" />
                            {bus.capacity} seats
                          </Badge>
                        </TableCell>
                        <TableCell>
                          <DropdownMenu>
                            <DropdownMenuTrigger asChild>
                              <motion.div whileHover={{ scale: 1.1 }} whileTap={{ scale: 0.9 }}>
                                <Button variant="ghost" size="icon">
                                  <MoreVertical className="h-4 w-4" />
                                </Button>
                              </motion.div>
                            </DropdownMenuTrigger>
                            <DropdownMenuContent align="end">
                              <DropdownMenuItem onClick={() => openEditDialog(bus)}>
                                <Edit2 className="h-4 w-4 mr-2" />
                                Edit
                              </DropdownMenuItem>
                              <DropdownMenuItem 
                                onClick={() => openDeleteDialog(bus)}
                                className="text-red-600"
                              >
                                <Trash2 className="h-4 w-4 mr-2" />
                                Delete
                              </DropdownMenuItem>
                            </DropdownMenuContent>
                          </DropdownMenu>
                        </TableCell>
                      </motion.tr>
                    ))
                  ) : (
                    <motion.tr
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      exit={{ opacity: 0 }}
                    >
                      <TableCell colSpan={4} className="text-center py-8 text-muted-foreground">
                        {searchTerm ? 'No buses match your search' : 'No buses found'}
                      </TableCell>
                    </motion.tr>
                  )}
                </AnimatePresence>
              </TableBody>
            </Table>
          </CardContent>
        </Card>
      </FadeIn>

      {/* Edit Dialog */}
      <Dialog open={isEditDialogOpen} onOpenChange={setIsEditDialogOpen}>
        <DialogContent className="sm:max-w-[500px]">
          <DialogHeader>
            <DialogTitle>Edit Bus</DialogTitle>
            <DialogDescription>
              Update bus details.
            </DialogDescription>
          </DialogHeader>
          <BusForm 
            formData={formData} 
            setFormData={setFormData} 
            errors={formErrors}
            routes={routes}
          />
          <DialogFooter>
            <Button 
              variant="outline" 
              onClick={() => {
                setIsEditDialogOpen(false);
                setSelectedBus(null);
                resetForm();
              }}
            >
              Cancel
            </Button>
            <Button onClick={handleUpdate} disabled={submitting}>
              {submitting ? 'Updating...' : 'Update Bus'}
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>

      {/* Delete Dialog */}
      <Dialog open={isDeleteDialogOpen} onOpenChange={setIsDeleteDialogOpen}>
        <DialogContent className="sm:max-w-[400px]">
          <DialogHeader>
            <DialogTitle className="flex items-center gap-2 text-red-600">
              <Trash2 className="h-5 w-5" />
              Delete Bus
            </DialogTitle>
            <DialogDescription>
              Are you sure you want to delete the bus with plate "{selectedBus?.plate}"? 
              This action cannot be undone.
            </DialogDescription>
          </DialogHeader>
          <DialogFooter>
            <Button 
              variant="outline" 
              onClick={() => {
                setIsDeleteDialogOpen(false);
                setSelectedBus(null);
              }}
            >
              Cancel
            </Button>
            <Button 
              variant="destructive" 
              onClick={handleDelete} 
              disabled={submitting}
            >
              {submitting ? 'Deleting...' : 'Delete Bus'}
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  );
}

interface BusFormProps {
  formData: CreateBusRequest;
  setFormData: (data: CreateBusRequest) => void;
  errors: Partial<Record<keyof CreateBusRequest, string>>;
  routes: RouteType[];
}

function BusForm({ formData, setFormData, errors, routes }: BusFormProps) {
  return (
    <div className="space-y-4 py-4">
      <motion.div 
        className="space-y-2"
        initial={{ opacity: 0, x: -10 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ delay: 0.1 }}
      >
        <Label htmlFor="plate">License Plate</Label>
        <Input
          id="plate"
          value={formData.plate}
          onChange={(e) => setFormData({ ...formData, plate: e.target.value })}
          placeholder="e.g., ABC-1234"
        />
        <AnimatePresence>
          {errors.plate && (
            <motion.p 
              className="text-sm text-red-500"
              initial={{ opacity: 0, y: -5 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -5 }}
            >
              {errors.plate}
            </motion.p>
          )}
        </AnimatePresence>
      </motion.div>
      
      <motion.div 
        className="space-y-2"
        initial={{ opacity: 0, x: -10 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ delay: 0.15 }}
      >
        <Label htmlFor="routeId">Assigned Route</Label>
        <Select
          value={formData.routeId.toString()}
          onValueChange={(value) => setFormData({ ...formData, routeId: parseInt(value) })}
        >
          <SelectTrigger>
            <SelectValue placeholder="Select a route" />
          </SelectTrigger>
          <SelectContent>
            {routes.map((route) => (
              <SelectItem key={route.id} value={route.id.toString()}>
                {route.name} ({route.startPoint} → {route.endPoint})
              </SelectItem>
            ))}
          </SelectContent>
        </Select>
        <AnimatePresence>
          {errors.routeId && (
            <motion.p 
              className="text-sm text-red-500"
              initial={{ opacity: 0, y: -5 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -5 }}
            >
              {errors.routeId}
            </motion.p>
          )}
        </AnimatePresence>
      </motion.div>
      
      <motion.div 
        className="space-y-2"
        initial={{ opacity: 0, x: -10 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ delay: 0.2 }}
      >
        <Label htmlFor="capacity">Passenger Capacity</Label>
        <Input
          id="capacity"
          type="number"
          min="1"
          value={formData.capacity}
          onChange={(e) => setFormData({ ...formData, capacity: parseInt(e.target.value) || 0 })}
          placeholder="e.g., 50"
        />
        <AnimatePresence>
          {errors.capacity && (
            <motion.p 
              className="text-sm text-red-500"
              initial={{ opacity: 0, y: -5 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -5 }}
            >
              {errors.capacity}
            </motion.p>
          )}
        </AnimatePresence>
      </motion.div>
    </div>
  );
}

function BusManagementSkeleton() {
  return (
    <div className="space-y-6 p-6">
      <div className="flex items-center justify-between">
        <div>
          <Skeleton className="h-8 w-[250px]" />
          <Skeleton className="h-4 w-[300px] mt-2" />
        </div>
        <Skeleton className="h-10 w-[120px]" />
      </div>
      
      <Card>
        <CardHeader>
          <Skeleton className="h-5 w-[100px]" />
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            {[1, 2, 3, 4, 5].map((i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: i * 0.05 }}
              >
                <Skeleton className="h-12 w-full" />
              </motion.div>
            ))}
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
