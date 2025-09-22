import React from 'react';
import { Bar } from 'react-chartjs-2';
import { Chart as ChartJS, CategoryScale, LinearScale, BarElement, Tooltip, Legend, Title } from 'chart.js';
import { Card, CardContent, CardHeader, CardTitle } from './ui/card';
import { Button } from './ui/button';
import { Badge } from './ui/badge';
import {
  Users,
  CreditCard,
  Building2,
  GraduationCap,
  Bell,
  AlertTriangle,
  TrendingUp,
  UserPlus,
  Plus,
  FileText,
  Phone,
  MapPin,
  Eye,
  Settings
} from 'lucide-react';
import { mockMetrics, mockChartData, mockRecentAdmissions, mockFeeTransactions, mockHostelRooms } from '../mock';

ChartJS.register(CategoryScale, LinearScale, BarElement, Tooltip, Legend, Title);

const Dashboard = () => {
  const metrics = [
    {
      title: 'Total Students',
      value: '50',
      change: '+12%',
      subtitle: 'Active enrollments',
      icon: Users,
      color: 'text-blue-600',
      bgColor: 'bg-blue-500',
      changeColor: 'text-green-500'
    },
    {
      title: 'Fees Collected Today',
      value: '₹135,000',
      change: '+8%',
      subtitle: 'Daily collection',
      icon: CreditCard,
      color: 'text-white',
      bgColor: 'bg-green-500',
      changeColor: 'text-green-500'
    },
    {
      title: 'Hostel Occupancy',
      value: '60%',
      change: '-3%',
      subtitle: 'Room utilization',
      icon: Building2,
      color: 'text-white',
      bgColor: 'bg-orange-500',
      changeColor: 'text-red-500'
    },
    {
      title: 'Exams This Month',
      value: '40',
      change: '+25%',
      subtitle: 'Conducted exams',
      icon: GraduationCap,
      color: 'text-white',
      bgColor: 'bg-purple-500',
      changeColor: 'text-green-500'
    },
    {
      title: 'Pending Notifications',
      value: '10',
      change: '',
      subtitle: 'Unread alerts',
      icon: Bell,
      color: 'text-white',
      bgColor: 'bg-red-500',
      changeColor: ''
    },
    {
      title: 'Outstanding Dues',
      value: '₹1,900,000',
      change: '+15%',
      subtitle: 'Pending payments',
      icon: AlertTriangle,
      color: 'text-gray-700',
      bgColor: 'bg-gray-200',
      changeColor: 'text-red-500'
    }
  ];

  const quickActions = [
    { name: 'Add Student', icon: UserPlus, color: 'bg-blue-600 hover:bg-blue-700' },
    { name: 'Collect Fee', icon: CreditCard, color: 'bg-green-600 hover:bg-green-700' },
    { name: 'Allocate Room', icon: Building2, color: 'bg-red-600 hover:bg-red-700' },
    { name: 'Add Exam Record', icon: GraduationCap, color: 'bg-purple-600 hover:bg-purple-700' }
  ];

  // Chart Data
  const chartData = [
    { month: 'Oct', value: 120000 },
    { month: 'Nov', value: 95000 },
    { month: 'Dec', value: 90000 },
    { month: 'Jan', value: 85000 },
    { month: 'Feb', value: 77000 },
    { month: 'Mar', value: 76000 },
    { month: 'Apr', value: 83000 },
    { month: 'May', value: 67000 },
    { month: 'Jun', value: 65000 },
    { month: 'Jul', value: 63000 },
    { month: 'Aug', value: 58000 },
    { month: 'Sep', value: 55000 }
  ];

  const examData = [
    { month: 'Jan', passRate: 92, failRate: 8 },
    { month: 'Feb', passRate: 89, failRate: 11 },
    { month: 'Mar', passRate: 84, failRate: 16 },
    { month: 'Apr', passRate: 94, failRate: 6 },
    { month: 'May', passRate: 86, failRate: 14 },
    { month: 'Jun', passRate: 88, failRate: 12 }
  ];

  const maxValue = Math.max(...chartData.map(d => d.value));

  const BarChart = ({ data, title }) => {
    const labels = data.map(d => d.month);
    const values = data.map(d => d.value);

    const chartDataCfg = {
      labels,
      datasets: [
        {
          label: 'Collected (₹)',
          data: values,
          backgroundColor: 'rgba(37, 99, 235, 0.6)',
          borderColor: 'rgba(37, 99, 235, 1)',
          borderWidth: 1,
          borderRadius: 8,
          barPercentage: 0.7,
          categoryPercentage: 0.6
        }
      ]
    };

    const options = {
      responsive: true,
      maintainAspectRatio: false,
      plugins: {
        legend: { display: false },
        title: { display: false },
        tooltip: {
          callbacks: {
            label: (ctx) => `₹${ctx.parsed.y.toLocaleString()}`
          }
        }
      },
      scales: {
        x: {
          grid: { display: false },
          ticks: { color: '#6b7280' }
        },
        y: {
          grid: { color: '#f1f5f9' },
          ticks: {
            color: '#6b7280',
            callback: (value) => {
              const v = Number(value);
              if (v >= 100000) return `₹${(v / 1000).toFixed(0)}k`;
              if (v >= 1000) return `₹${(v / 1000).toFixed(0)}k`;
              return `₹${v}`;
            }
          }
        }
      }
    };

    return (
      <Card className="col-span-2">
        <CardHeader>
          <div className="flex items-center justify-between">
            <div>
              <CardTitle className="flex items-center">
                <TrendingUp className="h-5 w-5 mr-2 text-green-500" />
                {title}
              </CardTitle>
              <p className="text-sm text-gray-600 mt-1">Fee collection performance over the last 12 months</p>
            </div>
          </div>
        </CardHeader>
        <CardContent>
          <div className="h-64">
            <Bar data={chartDataCfg} options={options} />
          </div>
        </CardContent>
      </Card>
    );
  };

  const PieChart = ({ title }) => (
    <Card>
      <CardHeader>
        <CardTitle>{title}</CardTitle>
        <p className="text-sm text-gray-600">Room status distribution</p>
      </CardHeader>
      <CardContent>
        <div className="flex items-center justify-center h-64">
          <div className="relative w-48 h-48">
            <svg className="w-48 h-48 transform -rotate-90">
              <circle
                cx="96"
                cy="96"
                r="80"
                fill="transparent"
                stroke="#ef4444"
                strokeWidth="32"
                strokeDasharray={`${(120/200) * 502.4} 502.4`}
              />
              <circle
                cx="96"
                cy="96"
                r="80"
                fill="transparent"
                stroke="#10b981"
                strokeWidth="32"
                strokeDasharray={`${(80/200) * 502.4} 502.4`}
                strokeDashoffset={`-${(120/200) * 502.4}`}
              />
            </svg>
            <div className="absolute inset-0 flex items-center justify-center">
              <div className="text-center">
                <div className="text-2xl font-bold">120</div>
                <div className="text-sm text-gray-600">occupied</div>
              </div>
            </div>
          </div>
        </div>
        <div className="mt-4 space-y-2">
          <div className="flex items-center">
            <div className="w-3 h-3 bg-red-500 rounded mr-2" />
            <span className="text-sm">occupied: 120</span>
          </div>
          <div className="flex items-center">
            <div className="w-3 h-3 bg-green-500 rounded mr-2" />
            <span className="text-sm">available: 80</span>
          </div>
        </div>
      </CardContent>
    </Card>
  );

  const LineChart = ({ data, title }) => (
    <Card className="col-span-3">
      <CardHeader>
        <CardTitle>{title}</CardTitle>
        <p className="text-sm text-gray-600">Pass vs Fail rate over recent exam cycles</p>
      </CardHeader>
      <CardContent>
        <div className="h-64 relative">
          <svg className="w-full h-full">
            {/* Grid lines */}
            {[0, 25, 50, 75, 100].map((y) => (
              <line
                key={y}
                x1="0"
                y1={`${100 - y}%`}
                x2="100%"
                y2={`${100 - y}%`}
                stroke="#e5e7eb"
                strokeWidth="1"
              />
            ))}
            
            {/* Pass rate line */}
            <polyline
              fill="none"
              stroke="#10b981"
              strokeWidth="3"
              points={data.map((d, i) => `${(i / (data.length - 1)) * 100},${100 - d.passRate}`).join(' ')}
            />
            
            {/* Fail rate line */}
            <polyline
              fill="none"
              stroke="#ef4444"
              strokeWidth="3"
              points={data.map((d, i) => `${(i / (data.length - 1)) * 100},${100 - d.failRate}`).join(' ')}
            />
            
            {/* Data points */}
            {data.map((d, i) => (
              <g key={i}>
                <circle
                  cx={`${(i / (data.length - 1)) * 100}%`}
                  cy={`${100 - d.passRate}%`}
                  r="4"
                  fill="#10b981"
                />
                <circle
                  cx={`${(i / (data.length - 1)) * 100}%`}
                  cy={`${100 - d.failRate}%`}
                  r="4"
                  fill="#ef4444"
                />
              </g>
            ))}
          </svg>
          
          {/* X-axis labels */}
          <div className="absolute bottom-0 left-0 right-0 flex justify-between text-xs text-gray-600">
            {data.map((d) => (
              <span key={d.month}>{d.month}</span>
            ))}
          </div>
          
          {/* Y-axis labels */}
          <div className="absolute left-0 top-0 bottom-0 flex flex-col justify-between text-xs text-gray-600">
            {[100, 75, 50, 25, 0].map((y) => (
              <span key={y}>{y}</span>
            ))}
          </div>
        </div>
        
        <div className="mt-4 flex items-center space-x-6">
          <div className="flex items-center">
            <div className="w-3 h-3 bg-red-500 rounded mr-2" />
            <span className="text-sm">Fail Rate (%)</span>
          </div>
          <div className="flex items-center">
            <div className="w-3 h-3 bg-green-500 rounded mr-2" />
            <span className="text-sm">Pass Rate (%)</span>
          </div>
          <div className="ml-auto bg-gray-50 p-2 rounded text-sm">
            <div className="text-red-600">Fail Rate (%): 14</div>
            <div className="text-green-600">Pass Rate (%): 86</div>
            <div className="text-gray-600">May</div>
          </div>
        </div>
      </CardContent>
    </Card>
  );

  return (
    <div className="space-y-6">
      {/* Welcome Header */}
      <div className="bg-blue-50 rounded-lg p-6">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-2xl font-bold text-gray-900">Welcome back, Admin User!</h1>
            <p className="text-gray-600 mt-1">Here's what's happening at your college today.</p>
          </div>
          <div className="text-right text-sm text-gray-600">
            <div>Sunday, September 7, 2025</div>
            <div className="text-xs">Last updated: 12:05:51</div>
          </div>
        </div>
      </div>

      {/* Metrics Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-6 gap-4">
        {metrics.map((metric, index) => {
          const Icon = metric.icon;
          return (
            <Card key={index} className="relative overflow-hidden">
              <CardContent className="p-4">
                <div className="flex items-center justify-between mb-2">
                  <div className="text-sm font-medium text-gray-600">{metric.title}</div>
                  <div className={`p-2 rounded-lg ${metric.bgColor}`}>
                    <Icon className={`h-5 w-5 ${metric.color}`} />
                  </div>
                </div>
                <div className="space-y-1">
                  <div className="text-2xl font-bold text-gray-900">{metric.value}</div>
                  {metric.change && (
                    <div className={`text-sm font-medium ${metric.changeColor}`}>
                      {metric.change}
                    </div>
                  )}
                  <div className="text-xs text-gray-500">{metric.subtitle}</div>
                </div>
              </CardContent>
            </Card>
          );
        })}
      </div>

      {/* Charts Section */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <BarChart data={chartData} title="Monthly Fee Collection Trend" />
        <PieChart title="Hostel Occupancy" />
      </div>

      <div className="grid grid-cols-1">
        <LineChart data={examData} title="Exam Performance Trend" />
      </div>

      {/* Bottom Section */}
      <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
        {/* Quick Actions */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center">
              <Plus className="h-5 w-5 mr-2" />
              Quick Actions
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-3">
            {quickActions.map((action, index) => {
              const Icon = action.icon;
              return (
                <Button
                  key={index}
                  className={`${action.color} text-white w-full h-12 flex items-center justify-start space-x-3 transition-all duration-200 hover:scale-105`}
                  onClick={() => {
                    console.log(`Quick action: ${action.name}`);
                  }}
                >
                  <Icon className="h-5 w-5" />
                  <span className="font-medium">{action.name}</span>
                </Button>
              );
            })}
          </CardContent>
        </Card>

        {/* Recent Admissions */}
        <Card>
          <CardHeader>
            <div className="flex items-center justify-between">
              <CardTitle>Recent Admissions</CardTitle>
              <Button variant="ghost" size="sm" className="flex items-center">
                <Eye className="h-4 w-4 mr-1" />
                View All
              </Button>
            </div>
            <p className="text-sm text-gray-600">Latest student enrollments</p>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {[
                { name: 'Student 25', course: 'MBA', date: '07/09/2025', status: 'pending' },
                { name: 'Student 24', course: 'Civil Engineering', date: '07/09/2025', status: 'pending' },
                { name: 'Student 23', course: 'Electrical Engineering', date: '07/09/2025', status: 'pending' },
                { name: 'Student 22', course: 'Mechanical Engineering', date: '07/09/2025', status: 'pending' },
                { name: 'Student 21', course: 'Computer Science', date: '07/09/2025', status: 'pending' }
              ].map((student, index) => (
                <div key={index} className="flex items-center justify-between">
                  <div>
                    <div className="font-medium text-sm">{student.name}</div>
                    <div className="text-xs text-gray-600">{student.course}</div>
                    <div className="text-xs text-gray-500">{student.date}</div>
                  </div>
                  <Badge variant="outline" className="text-orange-600 border-orange-200">
                    {student.status}
                  </Badge>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        {/* Recent Payments */}
        <Card>
          <CardHeader>
            <div className="flex items-center justify-between">
              <CardTitle>Recent Payments</CardTitle>
              <Button variant="ghost" size="sm" className="flex items-center">
                <Eye className="h-4 w-4 mr-1" />
                View All
              </Button>
            </div>
            <p className="text-sm text-gray-600">Latest fee collections</p>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {[
                { name: 'Student 15', amount: '₹8,000', method: 'Card', date: '07/09/2025' },
                { name: 'Student 14', amount: '₹7,500', method: 'Bank Transfer', date: '07/09/2025' },
                { name: 'Student 13', amount: '₹7,000', method: 'Upi', date: '07/09/2025' },
                { name: 'Student 12', amount: '₹6,500', method: 'Cash', date: '07/09/2025' },
                { name: 'Student 11', amount: '₹6,000', method: 'Card', date: '07/09/2025' }
              ].map((payment, index) => (
                <div key={index} className="space-y-1">
                  <div className="flex items-center justify-between">
                    <div className="font-medium text-sm">{payment.name}</div>
                    <div className="text-sm font-semibold">{payment.amount}</div>
                  </div>
                  <div className="flex items-center justify-between text-xs text-gray-600">
                    <span>{payment.method}</span>
                    <span>{payment.date}</span>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        {/* Hostel Overview */}
        <Card>
          <CardHeader>
            <div className="flex items-center justify-between">
              <CardTitle>Hostel Overview</CardTitle>
              <Button variant="ghost" size="sm" className="flex items-center">
                <Settings className="h-4 w-4 mr-1" />
                Manage
              </Button>
            </div>
            <p className="text-sm text-gray-600">Room occupancy status</p>
          </CardHeader>
          <CardContent>
            <div className="space-y-3">
              {[
                'A001', 'A002', 'A003', 'A004', 'A005', 'A006', 'A001', 'A007'
              ].map((room, index) => (
                <div key={index} className="flex items-center justify-between">
                  <div>
                    <div className="font-medium text-sm">Room {room}</div>
                    <div className="text-xs text-gray-600">Block A</div>
                  </div>
                  <Badge variant="outline" className="text-red-600 border-red-200 bg-red-50">
                    occupied
                  </Badge>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
};

export default Dashboard;