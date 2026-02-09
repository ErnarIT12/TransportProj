import { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Skeleton } from '@/components/ui/skeleton';
import { Alert, AlertDescription } from '@/components/ui/alert';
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
  Route,
  AlertCircle,
  Search,
  MapPin
} from 'lucide-react';
import type { Route as RouteType, CreateRouteRequest } from '@/types';
import { fetchRoutes, createRoute, updateRoute, deleteRoute } from '@/services/api';
import { FadeIn } from '@/components/animations';

export function RouteManagement() {
  const [routes, setRoutes] = useState<RouteType[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [searchTerm, setSearchTerm] = useState('');
  
  // Dialog states
  const [isCreateDialogOpen, setIsCreateDialogOpen] = useState(false);
  const [isEditDialogOpen, setIsEditDialogOpen] = useState(false);
  const [isDeleteDialogOpen, setIsDeleteDialogOpen] = useState(false);
  const [selectedRoute, setSelectedRoute] = useState<RouteType | null>(null);
  
  // Form state
  const [formData, setFormData] = useState<CreateRouteRequest>({
    name: '',
    startPoint: '',
    endPoint: '',
    distanceKm: 0,
  });
  const [formErrors, setFormErrors] = useState<Partial<Record<keyof CreateRouteRequest, string>>>({});
  const [submitting, setSubmitting] = useState(false);

  useEffect(() => {
    loadRoutes();
  }, []);

  const loadRoutes = async () => {
    try {
      setLoading(true);
      setError(null);
      const data = await fetchRoutes();
      setRoutes(data);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to load routes');
    } finally {
      setLoading(false);
    }
  };

  const validateForm = (): boolean => {
    const errors: Partial<Record<keyof CreateRouteRequest, string>> = {};
    
    if (!formData.name.trim()) {
      errors.name = 'Route name is required';
    }
    if (!formData.startPoint.trim()) {
      errors.startPoint = 'Start point is required';
    }
    if (!formData.endPoint.trim()) {
      errors.endPoint = 'End point is required';
    }
    if (formData.distanceKm <= 0) {
      errors.distanceKm = 'Distance must be greater than 0';
    }
    
    setFormErrors(errors);
    return Object.keys(errors).length === 0;
  };

  const handleCreate = async () => {
    if (!validateForm()) return;
    
    try {
      setSubmitting(true);
      await createRoute(formData);
      setIsCreateDialogOpen(false);
      resetForm();
      await loadRoutes();
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to create route');
    } finally {
      setSubmitting(false);
    }
  };

  const handleUpdate = async () => {
    if (!validateForm() || !selectedRoute) return;
    
    try {
      setSubmitting(true);
      await updateRoute(selectedRoute.id, formData);
      setIsEditDialogOpen(false);
      setSelectedRoute(null);
      resetForm();
      await loadRoutes();
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to update route');
    } finally {
      setSubmitting(false);
    }
  };

  const handleDelete = async () => {
    if (!selectedRoute) return;
    
    try {
      setSubmitting(true);
      await deleteRoute(selectedRoute.id);
      setIsDeleteDialogOpen(false);
      setSelectedRoute(null);
      await loadRoutes();
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to delete route');
    } finally {
      setSubmitting(false);
    }
  };

  const openEditDialog = (route: RouteType) => {
    setSelectedRoute(route);
    setFormData({
      name: route.name,
      startPoint: route.startPoint,
      endPoint: route.endPoint,
      distanceKm: route.distanceKm,
    });
    setIsEditDialogOpen(true);
  };

  const openDeleteDialog = (route: RouteType) => {
    setSelectedRoute(route);
    setIsDeleteDialogOpen(true);
  };

  const resetForm = () => {
    setFormData({
      name: '',
      startPoint: '',
      endPoint: '',
      distanceKm: 0,
    });
    setFormErrors({});
  };

  const filteredRoutes = routes.filter(route =>
    route.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
    route.startPoint.toLowerCase().includes(searchTerm.toLowerCase()) ||
    route.endPoint.toLowerCase().includes(searchTerm.toLowerCase())
  );

  if (loading) {
    return <RouteManagementSkeleton />;
  }

  return (
    <div className="space-y-6 p-6">
      {/* Header */}
      <FadeIn direction="down">
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
          <div>
            <h1 className="text-3xl font-bold tracking-tight flex items-center gap-2">
              <Route className="h-8 w-8" />
              Route Management
            </h1>
            <p className="text-muted-foreground mt-1">
              Manage transport routes and their details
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
                  Add Route
                </Button>
              </motion.div>
            </DialogTrigger>
            <DialogContent className="sm:max-w-[500px]">
              <DialogHeader>
                <DialogTitle>Create New Route</DialogTitle>
                <DialogDescription>
                  Add a new transport route to the system.
                </DialogDescription>
              </DialogHeader>
              <RouteForm 
                formData={formData} 
                setFormData={setFormData} 
                errors={formErrors}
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
                  {submitting ? 'Creating...' : 'Create Route'}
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

      {/* Routes Table */}
      <FadeIn delay={0.2}>
        <Card>
          <CardHeader>
            <div className="flex items-center justify-between">
              <CardTitle>All Routes</CardTitle>
              <motion.div 
                className="relative w-[300px]"
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.3 }}
              >
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                <Input
                  placeholder="Search routes..."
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
                  <TableHead>Route Name</TableHead>
                  <TableHead>Start Point</TableHead>
                  <TableHead>End Point</TableHead>
                  <TableHead className="text-right">Distance (km)</TableHead>
                  <TableHead className="w-[50px]"></TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                <AnimatePresence mode="wait">
                  {filteredRoutes.length > 0 ? (
                    filteredRoutes.map((route, index) => (
                      <motion.tr 
                        key={route.id}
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
                              #{route.id}
                            </Badge>
                            {route.name}
                          </div>
                        </TableCell>
                        <TableCell>
                          <div className="flex items-center gap-2">
                            <MapPin className="h-3 w-3 text-green-500" />
                            {route.startPoint}
                          </div>
                        </TableCell>
                        <TableCell>
                          <div className="flex items-center gap-2">
                            <MapPin className="h-3 w-3 text-red-500" />
                            {route.endPoint}
                          </div>
                        </TableCell>
                        <TableCell className="text-right">
                          <Badge variant="secondary">{route.distanceKm} km</Badge>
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
                              <DropdownMenuItem onClick={() => openEditDialog(route)}>
                                <Edit2 className="h-4 w-4 mr-2" />
                                Edit
                              </DropdownMenuItem>
                              <DropdownMenuItem 
                                onClick={() => openDeleteDialog(route)}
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
                      <TableCell colSpan={5} className="text-center py-8 text-muted-foreground">
                        {searchTerm ? 'No routes match your search' : 'No routes found'}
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
            <DialogTitle>Edit Route</DialogTitle>
            <DialogDescription>
              Update route details.
            </DialogDescription>
          </DialogHeader>
          <RouteForm 
            formData={formData} 
            setFormData={setFormData} 
            errors={formErrors}
          />
          <DialogFooter>
            <Button 
              variant="outline" 
              onClick={() => {
                setIsEditDialogOpen(false);
                setSelectedRoute(null);
                resetForm();
              }}
            >
              Cancel
            </Button>
            <Button onClick={handleUpdate} disabled={submitting}>
              {submitting ? 'Updating...' : 'Update Route'}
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
              Delete Route
            </DialogTitle>
            <DialogDescription>
              Are you sure you want to delete the route "{selectedRoute?.name}"? 
              This action cannot be undone.
            </DialogDescription>
          </DialogHeader>
          <DialogFooter>
            <Button 
              variant="outline" 
              onClick={() => {
                setIsDeleteDialogOpen(false);
                setSelectedRoute(null);
              }}
            >
              Cancel
            </Button>
            <Button 
              variant="destructive" 
              onClick={handleDelete} 
              disabled={submitting}
            >
              {submitting ? 'Deleting...' : 'Delete Route'}
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  );
}

interface RouteFormProps {
  formData: CreateRouteRequest;
  setFormData: (data: CreateRouteRequest) => void;
  errors: Partial<Record<keyof CreateRouteRequest, string>>;
}

function RouteForm({ formData, setFormData, errors }: RouteFormProps) {
  return (
    <div className="space-y-4 py-4">
      <motion.div 
        className="space-y-2"
        initial={{ opacity: 0, x: -10 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ delay: 0.1 }}
      >
        <Label htmlFor="name">Route Name</Label>
        <Input
          id="name"
          value={formData.name}
          onChange={(e) => setFormData({ ...formData, name: e.target.value })}
          placeholder="e.g., Downtown Express"
        />
        <AnimatePresence>
          {errors.name && (
            <motion.p 
              className="text-sm text-red-500"
              initial={{ opacity: 0, y: -5 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -5 }}
            >
              {errors.name}
            </motion.p>
          )}
        </AnimatePresence>
      </motion.div>
      
      <motion.div 
        className="grid grid-cols-2 gap-4"
        initial={{ opacity: 0, x: -10 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ delay: 0.15 }}
      >
        <div className="space-y-2">
          <Label htmlFor="startPoint">Start Point</Label>
          <Input
            id="startPoint"
            value={formData.startPoint}
            onChange={(e) => setFormData({ ...formData, startPoint: e.target.value })}
            placeholder="e.g., Central Station"
          />
          <AnimatePresence>
            {errors.startPoint && (
              <motion.p 
                className="text-sm text-red-500"
                initial={{ opacity: 0, y: -5 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -5 }}
              >
                {errors.startPoint}
              </motion.p>
            )}
          </AnimatePresence>
        </div>
        
        <div className="space-y-2">
          <Label htmlFor="endPoint">End Point</Label>
          <Input
            id="endPoint"
            value={formData.endPoint}
            onChange={(e) => setFormData({ ...formData, endPoint: e.target.value })}
            placeholder="e.g., Airport Terminal"
          />
          <AnimatePresence>
            {errors.endPoint && (
              <motion.p 
                className="text-sm text-red-500"
                initial={{ opacity: 0, y: -5 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -5 }}
              >
                {errors.endPoint}
              </motion.p>
            )}
          </AnimatePresence>
        </div>
      </motion.div>
      
      <motion.div 
        className="space-y-2"
        initial={{ opacity: 0, x: -10 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ delay: 0.2 }}
      >
        <Label htmlFor="distanceKm">Distance (km)</Label>
        <Input
          id="distanceKm"
          type="number"
          min="0"
          step="0.1"
          value={formData.distanceKm}
          onChange={(e) => setFormData({ ...formData, distanceKm: parseFloat(e.target.value) || 0 })}
          placeholder="e.g., 15.5"
        />
        <AnimatePresence>
          {errors.distanceKm && (
            <motion.p 
              className="text-sm text-red-500"
              initial={{ opacity: 0, y: -5 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -5 }}
            >
              {errors.distanceKm}
            </motion.p>
          )}
        </AnimatePresence>
      </motion.div>
    </div>
  );
}

function RouteManagementSkeleton() {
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
