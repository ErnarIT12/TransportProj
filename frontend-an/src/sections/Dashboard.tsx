import { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Skeleton } from '@/components/ui/skeleton';
import { Alert, AlertDescription } from '@/components/ui/alert';
import { Badge } from '@/components/ui/badge';
import { 
  Bus, 
  Route, 
  Users, 
  TrendingUp, 
  AlertCircle,
  Award
} from 'lucide-react';
import type { DashboardMetrics } from '@/types';
import { fetchDashboardMetrics } from '@/services/api';
import { 
  BarChart, 
  Bar, 
  XAxis, 
  YAxis, 
  CartesianGrid, 
  Tooltip, 
  ResponsiveContainer,
  Cell
} from 'recharts';
import { 
  AnimatedNumber, 
  FadeIn,
  StaggerContainer, 
  StaggerItem
} from '@/components/animations';

export function Dashboard() {
  const [metrics, setMetrics] = useState<DashboardMetrics | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    loadDashboardData();
  }, []);

  const loadDashboardData = async () => {
    try {
      setLoading(true);
      setError(null);
      const data = await fetchDashboardMetrics();
      setMetrics(data);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to load dashboard data');
    } finally {
      setLoading(false);
    }
  };

  if (loading) {
    return <DashboardSkeleton />;
  }

  if (error) {
    return (
      <FadeIn>
        <Alert variant="destructive" className="m-4">
          <AlertCircle className="h-4 w-4" />
          <AlertDescription>
            {error}
            <motion.button 
              onClick={loadDashboardData}
              className="ml-2 underline hover:no-underline"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              Retry
            </motion.button>
          </AlertDescription>
        </Alert>
      </FadeIn>
    );
  }

  if (!metrics) {
    return (
      <FadeIn>
        <Alert variant="destructive" className="m-4">
          <AlertCircle className="h-4 w-4" />
          <AlertDescription>No dashboard data available</AlertDescription>
        </Alert>
      </FadeIn>
    );
  }

  const chartData = metrics.routeLoads.map((load) => ({
    name: load.routeName,
    busCount: load.busCount,
    averageCapacity: load.averageCapacity,
  }));

  const colors = ['#3b82f6', '#10b981', '#f59e0b', '#ef4444', '#8b5cf6', '#ec4899'];

  return (
    <div className="space-y-6 p-6">
      {/* Header */}
      <FadeIn direction="down">
        <div>
          <h1 className="text-3xl font-bold tracking-tight">Dashboard</h1>
          <p className="text-muted-foreground mt-1">
            Overview of your transport management system
          </p>
        </div>
      </FadeIn>

      {/* Metrics Cards */}
      <StaggerContainer className="grid gap-4 md:grid-cols-2 lg:grid-cols-3" staggerDelay={0.15}>
        <StaggerItem>
          <MetricCard
            title="Total Routes"
            value={metrics.routeCount}
            icon={<Route className="h-4 w-4 text-blue-600" />}
            description="Active transport routes"
            trend="+2 this month"
            color="blue"
          />
        </StaggerItem>
        <StaggerItem>
          <MetricCard
            title="Total Buses"
            value={metrics.busCount}
            icon={<Bus className="h-4 w-4 text-green-600" />}
            description="Buses in operation"
            trend="+5 this month"
            color="green"
          />
        </StaggerItem>
        <StaggerItem>
          <MetricCard
            title="Average Capacity"
            value={Math.round(metrics.averageCapacity)}
            icon={<Users className="h-4 w-4 text-amber-600" />}
            description="Passengers per bus"
            suffix=" seats"
            color="amber"
          />
        </StaggerItem>
      </StaggerContainer>

      {/* Charts Section */}
      <div className="grid gap-4 md:grid-cols-2">
        {/* Route Loads Chart */}
        <FadeIn delay={0.4} className="col-span-2 lg:col-span-1">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <TrendingUp className="h-5 w-5" />
                Bus Count per Route
              </CardTitle>
            </CardHeader>
            <CardContent>
              <motion.div 
                className="h-[300px]"
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.6, delay: 0.5 }}
              >
                <ResponsiveContainer width="100%" height="100%">
                  <BarChart data={chartData} margin={{ top: 10, right: 30, left: 0, bottom: 0 }}>
                    <CartesianGrid strokeDasharray="3 3" className="stroke-muted" />
                    <XAxis 
                      dataKey="name" 
                      tick={{ fontSize: 12 }}
                      interval={0}
                      angle={-45}
                      textAnchor="end"
                      height={80}
                    />
                    <YAxis tick={{ fontSize: 12 }} />
                    <Tooltip 
                      contentStyle={{ 
                        backgroundColor: 'hsl(var(--card))',
                        border: '1px solid hsl(var(--border))',
                        borderRadius: '6px'
                      }}
                      cursor={{ fill: 'hsl(var(--muted))', opacity: 0.3 }}
                    />
                    <Bar 
                      dataKey="busCount" 
                      radius={[4, 4, 0, 0]}
                      animationDuration={1500}
                      animationBegin={600}
                    >
                      {chartData.map((_, index) => (
                        <Cell key={`cell-${index}`} fill={colors[index % colors.length]} />
                      ))}
                    </Bar>
                  </BarChart>
                </ResponsiveContainer>
              </motion.div>
            </CardContent>
          </Card>
        </FadeIn>

        {/* Top Buses */}
        <FadeIn delay={0.5} className="col-span-2 lg:col-span-1">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Award className="h-5 w-5" />
                Top High Capacity Buses
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-3">
                <AnimatePresence>
                  {metrics.topBusPlates.length > 0 ? (
                    metrics.topBusPlates.map((plate, index) => (
                      <motion.div 
                        key={plate} 
                        className="flex items-center justify-between p-3 bg-muted/50 rounded-lg"
                        initial={{ opacity: 0, x: -30 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ 
                          duration: 0.4, 
                          delay: 0.6 + index * 0.1,
                          ease: [0.25, 0.46, 0.45, 0.94]
                        }}
                        whileHover={{ 
                          scale: 1.02, 
                          backgroundColor: 'hsl(var(--muted))',
                          transition: { duration: 0.2 }
                        }}
                      >
                        <div className="flex items-center gap-3">
                          <motion.div 
                            className={`
                              w-8 h-8 rounded-full flex items-center justify-center text-sm font-bold
                              ${index === 0 ? 'bg-yellow-100 text-yellow-700' : ''}
                              ${index === 1 ? 'bg-gray-100 text-gray-700' : ''}
                              ${index === 2 ? 'bg-orange-100 text-orange-700' : ''}
                              ${index > 2 ? 'bg-blue-100 text-blue-700' : ''}
                            `}
                            initial={{ scale: 0 }}
                            animate={{ scale: 1 }}
                            transition={{ 
                              type: 'spring',
                              stiffness: 500,
                              damping: 15,
                              delay: 0.7 + index * 0.1
                            }}
                          >
                            {index + 1}
                          </motion.div>
                          <span className="font-medium">{plate}</span>
                        </div>
                        <Badge variant="secondary">Top Performer</Badge>
                      </motion.div>
                    ))
                  ) : (
                    <motion.p 
                      className="text-muted-foreground text-center py-8"
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                    >
                      No high capacity buses available
                    </motion.p>
                  )}
                </AnimatePresence>
              </div>
            </CardContent>
          </Card>
        </FadeIn>
      </div>

      {/* Route Loads Detail Table */}
      <FadeIn delay={0.6}>
        <Card>
          <CardHeader>
            <CardTitle>Route Load Details</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead>
                  <tr className="border-b">
                    <th className="text-left py-3 px-4 font-medium">Route Name</th>
                    <th className="text-center py-3 px-4 font-medium">Bus Count</th>
                    <th className="text-center py-3 px-4 font-medium">Avg Capacity</th>
                    <th className="text-right py-3 px-4 font-medium">Total Capacity</th>
                  </tr>
                </thead>
                <tbody>
                  <AnimatePresence>
                    {metrics.routeLoads.map((load, index) => (
                      <motion.tr 
                        key={load.routeName} 
                        className="border-b hover:bg-muted/50"
                        initial={{ opacity: 0, y: 10 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ 
                          duration: 0.3, 
                          delay: 0.7 + index * 0.05 
                        }}
                      >
                        <td className="py-3 px-4 font-medium">{load.routeName}</td>
                        <td className="py-3 px-4 text-center">
                          <Badge variant="outline">{load.busCount}</Badge>
                        </td>
                        <td className="py-3 px-4 text-center">
                          {Math.round(load.averageCapacity)} seats
                        </td>
                        <td className="py-3 px-4 text-right">
                          {Math.round(load.busCount * load.averageCapacity)} seats
                        </td>
                      </motion.tr>
                    ))}
                  </AnimatePresence>
                </tbody>
              </table>
            </div>
          </CardContent>
        </Card>
      </FadeIn>
    </div>
  );
}

interface MetricCardProps {
  title: string;
  value: number;
  icon: React.ReactNode;
  description: string;
  trend?: string;
  suffix?: string;
  color?: 'blue' | 'green' | 'amber' | 'red' | 'purple';
}

function MetricCard({ title, value, icon, description, trend, suffix = '', color = 'blue' }: MetricCardProps) {
  const colorClasses = {
    blue: 'bg-blue-50 text-blue-600',
    green: 'bg-green-50 text-green-600',
    amber: 'bg-amber-50 text-amber-600',
    red: 'bg-red-50 text-red-600',
    purple: 'bg-purple-50 text-purple-600',
  };

  return (
    <motion.div
      whileHover={{ 
        y: -8, 
        scale: 1.02,
        transition: { duration: 0.2, ease: 'easeOut' }
      }}
      whileTap={{ scale: 0.98 }}
    >
      <Card className="h-full overflow-hidden">
        <CardHeader className="flex flex-row items-center justify-between pb-2">
          <CardTitle className="text-sm font-medium text-muted-foreground">
            {title}
          </CardTitle>
          <motion.div 
            className={`p-2 rounded-full ${colorClasses[color]}`}
            initial={{ rotate: -180, scale: 0 }}
            animate={{ rotate: 0, scale: 1 }}
            transition={{ 
              type: 'spring',
              stiffness: 260,
              damping: 20,
              delay: 0.2
            }}
          >
            {icon}
          </motion.div>
        </CardHeader>
        <CardContent>
          <div className="text-3xl font-bold">
            <AnimatedNumber value={value} suffix={suffix} />
          </div>
          <p className="text-xs text-muted-foreground mt-1">{description}</p>
          {trend && (
            <motion.div 
              className="flex items-center gap-1 mt-2"
              initial={{ opacity: 0, x: -10 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.8 }}
            >
              <TrendingUp className="h-3 w-3 text-green-500" />
              <span className="text-xs text-green-600 font-medium">{trend}</span>
            </motion.div>
          )}
        </CardContent>
      </Card>
    </motion.div>
  );
}

function DashboardSkeleton() {
  return (
    <div className="space-y-6 p-6">
      <div>
        <Skeleton className="h-8 w-[200px]" />
        <Skeleton className="h-4 w-[300px] mt-2" />
      </div>
      
      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
        {[1, 2, 3].map((i) => (
          <motion.div
            key={i}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.1 }}
          >
            <Card>
              <CardHeader className="flex flex-row items-center justify-between pb-2">
                <Skeleton className="h-4 w-[100px]" />
                <Skeleton className="h-8 w-8 rounded-full" />
              </CardHeader>
              <CardContent>
                <Skeleton className="h-8 w-[80px]" />
                <Skeleton className="h-3 w-[150px] mt-2" />
              </CardContent>
            </Card>
          </motion.div>
        ))}
      </div>

      <div className="grid gap-4 md:grid-cols-2">
        <Card className="col-span-2 lg:col-span-1">
          <CardHeader>
            <Skeleton className="h-5 w-[150px]" />
          </CardHeader>
          <CardContent>
            <Skeleton className="h-[300px] w-full" />
          </CardContent>
        </Card>
        <Card className="col-span-2 lg:col-span-1">
          <CardHeader>
            <Skeleton className="h-5 w-[180px]" />
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {[1, 2, 3, 4, 5].map((i) => (
                <Skeleton key={i} className="h-12 w-full" />
              ))}
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
