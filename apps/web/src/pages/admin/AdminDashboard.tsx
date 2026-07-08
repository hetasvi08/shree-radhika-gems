import { 
  BarChart, 
  Bar, 
  LineChart, 
  Line, 
  PieChart, 
  Pie, 
  Cell, 
  XAxis, 
  YAxis, 
  CartesianGrid, 
  Tooltip, 
  Legend, 
  ResponsiveContainer 
} from 'recharts';

const salesData = [
  { name: 'Jan', revenue: 40000, orders: 240 },
  { name: 'Feb', revenue: 30000, orders: 180 },
  { name: 'Mar', revenue: 20000, orders: 120 },
  { name: 'Apr', revenue: 27800, orders: 160 },
  { name: 'May', revenue: 18900, orders: 110 },
  { name: 'Jun', revenue: 23900, orders: 140 },
];

const categoryData = [
  { name: 'Ruby', value: 400 },
  { name: 'Sapphire', value: 300 },
  { name: 'Emerald', value: 200 },
  { name: 'Diamond', value: 100 },
];

const orderStatusData = [
  { name: 'Pending', value: 30 },
  { name: 'Confirmed', value: 25 },
  { name: 'Processing', value: 20 },
  { name: 'Shipped', value: 15 },
  { name: 'Delivered', value: 8 },
  { name: 'Cancelled', value: 2 },
];

const COLORS = ['#C9A227', '#374151', '#9CA3AF', '#E5E7EB', '#F8F3E8', '#D1D5DB'];

const StatCard = ({ title, value, change, icon: Icon }: any) => (
  <div className="rounded-[1.75rem] border border-[#E5E7EB] bg-white p-6 shadow-sm hover:shadow-md transition-shadow">
    <div className="flex items-center justify-between">
      <div>
        <p className="text-sm font-medium text-[#9CA3AF]">{title}</p>
        <p className="mt-2 text-3xl font-semibold text-[#374151]">{value}</p>
        <p className={`mt-2 text-sm ${change >= 0 ? 'text-green-600' : 'text-red-600'}`}>
          {change >= 0 ? '+' : ''}{change}% from last month
        </p>
      </div>
      <div className="h-12 w-12 rounded-full bg-[#F8F3E8] flex items-center justify-center">
        <Icon className="h-6 w-6 text-[#C9A227]" />
      </div>
    </div>
  </div>
);

const RecentOrderRow = ({ order }: any) => (
  <tr className="border-b border-[#E5E7EB] hover:bg-[#F8F3E8] transition-colors">
    <td className="px-6 py-4 text-sm text-[#374151]">{order.id}</td>
    <td className="px-6 py-4 text-sm text-[#374151]">{order.customer}</td>
    <td className="px-6 py-4 text-sm text-[#374151]">{order.product}</td>
    <td className="px-6 py-4 text-sm font-medium text-[#374151]">${order.amount}</td>
    <td className="px-6 py-4">
      <span className={`inline-flex rounded-full px-3 py-1 text-xs font-medium ${
        order.status === 'Delivered' ? 'bg-green-100 text-green-800' :
        order.status === 'Pending' ? 'bg-yellow-100 text-yellow-800' :
        order.status === 'Cancelled' ? 'bg-red-100 text-red-800' :
        'bg-blue-100 text-blue-800'
      }`}>
        {order.status}
      </span>
    </td>
    <td className="px-6 py-4 text-sm text-[#9CA3AF]">{order.date}</td>
  </tr>
);

export const AdminDashboard = () => {
  const recentOrders = [
    { id: '#ORD-001', customer: 'John Doe', product: 'Burmese Ruby', amount: '12,500', status: 'Pending', date: '2024-01-15' },
    { id: '#ORD-002', customer: 'Jane Smith', product: 'Blue Sapphire', amount: '8,900', status: 'Confirmed', date: '2024-01-14' },
    { id: '#ORD-003', customer: 'Mike Johnson', product: 'Zambian Emerald', amount: '15,200', status: 'Processing', date: '2024-01-14' },
    { id: '#ORD-004', customer: 'Sarah Wilson', product: 'Diamond Ring', amount: '25,000', status: 'Delivered', date: '2024-01-13' },
    { id: '#ORD-005', customer: 'Tom Brown', product: 'Ruby Pendant', amount: '7,800', status: 'Cancelled', date: '2024-01-12' },
  ];

  const lowStockProducts = [
    { name: 'Burmese Ruby (3ct)', stock: 2, status: 'Critical' },
    { name: 'Blue Sapphire (5ct)', stock: 5, status: 'Low' },
    { name: 'Zambian Emerald (4ct)', stock: 3, status: 'Critical' },
    { name: 'Diamond (2ct)', stock: 4, status: 'Low' },
  ];

  return (
    <div className="space-y-6">
      {/* Page Header */}
      <div>
        <h1 className="text-2xl font-semibold text-[#374151]">Dashboard</h1>
        <p className="text-[#9CA3AF]">Welcome back! Here's what's happening with your store today.</p>
      </div>

      {/* Stats Cards */}
      <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
        <StatCard 
          title="Total Revenue" 
          value="$125,400" 
          change={12} 
          icon={({ className }: any) => <span className={className}>$</span>}
        />
        <StatCard 
          title="Total Orders" 
          value="1,240" 
          change={8} 
          icon={({ className }: any) => <span className={className}>📦</span>}
        />
        <StatCard 
          title="Total Customers" 
          value="3,420" 
          change={15} 
          icon={({ className }: any) => <span className={className}>👥</span>}
        />
        <StatCard 
          title="Total Products" 
          value="856" 
          change={5} 
          icon={({ className }: any) => <span className={className}>💎</span>}
        />
      </div>

      {/* Secondary Stats */}
      <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
        <StatCard 
          title="Pending Orders" 
          value="45" 
          change={-3} 
          icon={({ className }: any) => <span className={className}>⏳</span>}
        />
        <StatCard 
          title="Completed Orders" 
          value="1,195" 
          change={10} 
          icon={({ className }: any) => <span className={className}>✅</span>}
        />
        <StatCard 
          title="Low Stock Items" 
          value="12" 
          change={-8} 
          icon={({ className }: any) => <span className={className}>⚠️</span>}
        />
        <StatCard 
          title="Categories" 
          value="24" 
          change={2} 
          icon={({ className }: any) => <span className={className}>📁</span>}
        />
      </div>

      {/* Charts */}
      <div className="grid gap-6 lg:grid-cols-2">
        {/* Sales Chart */}
        <div className="rounded-[1.75rem] border border-[#E5E7EB] bg-white p-6 shadow-sm">
          <h3 className="text-lg font-semibold text-[#374151] mb-4">Sales Analytics</h3>
          <ResponsiveContainer width="100%" height={300}>
            <LineChart data={salesData}>
              <CartesianGrid strokeDasharray="3 3" stroke="#E5E7EB" />
              <XAxis dataKey="name" stroke="#9CA3AF" />
              <YAxis stroke="#9CA3AF" />
              <Tooltip 
                contentStyle={{ 
                  backgroundColor: '#FFFFFF', 
                  border: '1px solid #E5E7EB',
                  borderRadius: '8px'
                }}
              />
              <Legend />
              <Line type="monotone" dataKey="revenue" stroke="#C9A227" strokeWidth={2} name="Revenue" />
              <Line type="monotone" dataKey="orders" stroke="#374151" strokeWidth={2} name="Orders" />
            </LineChart>
          </ResponsiveContainer>
        </div>

        {/* Category Distribution */}
        <div className="rounded-[1.75rem] border border-[#E5E7EB] bg-white p-6 shadow-sm">
          <h3 className="text-lg font-semibold text-[#374151] mb-4">Category Distribution</h3>
          <ResponsiveContainer width="100%" height={300}>
            <PieChart>
              <Pie
                data={categoryData}
                cx="50%"
                cy="50%"
                labelLine={false}
                label={({ name, percent }) => `${name} ${(percent * 100).toFixed(0)}%`}
                outerRadius={80}
                fill="#8884d8"
                dataKey="value"
              >
                {categoryData.map((entry, index) => (
                  <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                ))}
              </Pie>
              <Tooltip />
            </PieChart>
          </ResponsiveContainer>
        </div>
      </div>

      {/* Order Status Chart */}
      <div className="rounded-[1.75rem] border border-[#E5E7EB] bg-white p-6 shadow-sm">
        <h3 className="text-lg font-semibold text-[#374151] mb-4">Order Status Distribution</h3>
        <ResponsiveContainer width="100%" height={300}>
          <BarChart data={orderStatusData}>
            <CartesianGrid strokeDasharray="3 3" stroke="#E5E7EB" />
            <XAxis dataKey="name" stroke="#9CA3AF" />
            <YAxis stroke="#9CA3AF" />
            <Tooltip 
              contentStyle={{ 
                backgroundColor: '#FFFFFF', 
                border: '1px solid #E5E7EB',
                borderRadius: '8px'
              }}
            />
            <Bar dataKey="value" fill="#C9A227" radius={[8, 8, 0, 0]} />
          </BarChart>
        </ResponsiveContainer>
      </div>

      {/* Recent Orders */}
      <div className="rounded-[1.75rem] border border-[#E5E7EB] bg-white shadow-sm overflow-hidden">
        <div className="p-6 border-b border-[#E5E7EB]">
          <h3 className="text-lg font-semibold text-[#374151]">Recent Orders</h3>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead className="bg-[#F8F3E8]">
              <tr>
                <th className="px-6 py-3 text-left text-xs font-medium text-[#374151] uppercase tracking-wider">Order ID</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-[#374151] uppercase tracking-wider">Customer</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-[#374151] uppercase tracking-wider">Product</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-[#374151] uppercase tracking-wider">Amount</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-[#374151] uppercase tracking-wider">Status</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-[#374151] uppercase tracking-wider">Date</th>
              </tr>
            </thead>
            <tbody>
              {recentOrders.map((order, index) => (
                <RecentOrderRow key={index} order={order} />
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Low Stock Alert */}
      <div className="rounded-[1.75rem] border border-red-200 bg-red-50 p-6 shadow-sm">
        <h3 className="text-lg font-semibold text-red-800 mb-4">⚠️ Low Stock Alert</h3>
        <div className="space-y-3">
          {lowStockProducts.map((product, index) => (
            <div key={index} className="flex items-center justify-between rounded-lg bg-white p-4 border border-red-200">
              <div>
                <p className="font-medium text-[#374151]">{product.name}</p>
                <p className="text-sm text-[#9CA3AF]">Stock: {product.stock} units</p>
              </div>
              <span className={`rounded-full px-3 py-1 text-xs font-medium ${
                product.status === 'Critical' ? 'bg-red-100 text-red-800' : 'bg-yellow-100 text-yellow-800'
              }`}>
                {product.status}
              </span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};
