interface ProductExportData {
  name: string;
  sku: string;
  category: string;
  subcategory?: string;
  originalPrice: number;
  salePrice: number;
  discountPercentage: number;
  stockQuantity: number;
  status: string;
  isFeatured: boolean;
  isBestSeller: boolean;
  createdAt: string;
}

export const exportToCSV = (data: ProductExportData[], filename: string = 'products') => {
  // Define CSV headers
  const headers = [
    'Name',
    'SKU',
    'Category',
    'Subcategory',
    'Original Price',
    'Sale Price',
    'Discount %',
    'Stock Quantity',
    'Status',
    'Featured',
    'Best Seller',
    'Created At'
  ];

  // Convert data to CSV format
  const csvRows = [
    headers.join(','),
    ...data.map(product => [
      `"${product.name}"`,
      `"${product.sku}"`,
      `"${product.category}"`,
      `"${product.subcategory || ''}"`,
      product.originalPrice,
      product.salePrice,
      product.discountPercentage,
      product.stockQuantity,
      product.status,
      product.isFeatured ? 'Yes' : 'No',
      product.isBestSeller ? 'Yes' : 'No',
      product.createdAt
    ].join(','))
  ];

  const csvContent = csvRows.join('\n');
  const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' });
  const link = document.createElement('a');
  const url = URL.createObjectURL(blob);
  link.setAttribute('href', url);
  link.setAttribute('download', `${filename}.csv`);
  link.style.visibility = 'hidden';
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
  URL.revokeObjectURL(url);
};

export const exportToExcel = (data: ProductExportData[], filename: string = 'products') => {
  // Note: For full Excel export, install xlsx package: npm install xlsx
  // This is a simplified version that exports as CSV with .xlsx extension
  console.warn('For full Excel export, install xlsx package. Falling back to CSV export.');
  exportToCSV(data, filename);
};

export const exportToPDF = (data: ProductExportData[], filename: string = 'products') => {
  // Note: For PDF export, install jsPDF and jspdf-autotable: npm install jspdf jspdf-autotable
  // This is a placeholder - actual PDF generation requires these packages
  console.warn('For PDF export, install jspdf and jspdf-autotable packages.');
  alert('PDF export requires jspdf and jspdf-autotable packages. Please install them: npm install jspdf jspdf-autotable');
  
  // Fallback to CSV
  exportToCSV(data, filename);
};
