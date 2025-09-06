"use client"
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import { ChartContainer, ChartTooltip, ChartTooltipContent } from '@/components/ui/chart';
import { Bar, BarChart, CartesianGrid, XAxis, YAxis } from 'recharts';

const chartData = [
  { day: 'Mon', hours: 5.5 },
  { day: 'Tue', hours: 7.2 },
  { day: 'Wed', hours: 8.1 },
  { day: 'Thu', hours: 6.8 },
  { day: 'Fri', hours: 7.5 },
  { day: 'Sat', hours: 2.3 },
  { day: 'Sun', hours: 0 },
];

const chartConfig = {
  hours: {
    label: 'Billable Hours',
    color: 'hsl(var(--primary))',
  },
};

export default function DashboardMetrics() {
  return (
    <>
      <div className="grid gap-4 md:grid-cols-2 md:gap-8 lg:grid-cols-4">
        <Card>
          <CardHeader>
            <CardTitle>Revenue (Month)</CardTitle>
            <CardDescription>Total billable revenue this month.</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="text-4xl font-bold">$45,231.89</div>
            <p className="text-xs text-muted-foreground">+20.1% from last month</p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader>
            <CardTitle>Billable Hours (Month)</CardTitle>
            <CardDescription>Total hours logged this month.</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="text-4xl font-bold">128.5</div>
             <p className="text-xs text-muted-foreground">+12.2% from last month</p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader>
            <CardTitle>Utilization</CardTitle>
            <CardDescription>Billable vs. non-billable hours.</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="text-4xl font-bold">82%</div>
            <p className="text-xs text-muted-foreground">+2% from last month</p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader>
            <CardTitle>Outstanding Invoices</CardTitle>
            <CardDescription>Amount pending from clients.</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="text-4xl font-bold">$12,780.00</div>
            <p className="text-xs text-muted-foreground">3 invoices overdue</p>
          </CardContent>
        </Card>
      </div>
      <Card>
        <CardHeader>
          <CardTitle>Billable Hours This Week</CardTitle>
          <CardDescription>A summary of your team's billable hours.</CardDescription>
        </CardHeader>
        <CardContent>
          <ChartContainer config={chartConfig} className="min-h-[200px] w-full">
            <BarChart accessibilityLayer data={chartData}>
              <CartesianGrid vertical={false} />
              <XAxis
                dataKey="day"
                tickLine={false}
                tickMargin={10}
                axisLine={false}
              />
              <YAxis
                tickLine={false}
                axisLine={false}
                tickMargin={10}
                />
              <ChartTooltip
                content={<ChartTooltipContent />}
                cursor={false}
              />
              <Bar dataKey="hours" fill="var(--color-hours)" radius={4} />
            </BarChart>
          </ChartContainer>
        </CardContent>
      </Card>
    </>
  );
}
