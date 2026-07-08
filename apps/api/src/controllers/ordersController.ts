import PDFDocument from 'pdfkit';
import type { Response } from 'express';
import { OrderModel } from '../models/Order.js';
import { OrderItemModel } from '../models/OrderItem.js';
import { ProductModel } from '../models/Product.js';
import { ApiError } from '../utils/apiError.js';
import type { AuthenticatedRequest } from '../middleware/auth.js';

const cancellableStatuses = new Set(['pending', 'confirmed', 'processing', 'packed']);

const orderPopulate = [
  { path: 'user', select: 'name email phone addresses' },
  { path: 'items', populate: { path: 'product', select: 'title slug sku price salePrice images category stock origin certificationStatus' } }
];

const normalize = (document: any) => {
  const plain = document.toObject ? document.toObject() : document;
  return {
    ...plain,
    id: String(plain._id),
    items: (plain.items ?? []).map((item: any) => ({
      ...item,
      id: String(item._id),
      product: item.product ? {
        ...item.product,
        id: String(item.product._id),
        image: item.product.images?.[0]?.url ?? item.image ?? ''
      } : null
    }))
  };
};

const compareOrders = (sort: string) => {
  return (left: any, right: any) => {
    switch (sort) {
      case 'oldest':
        return new Date(left.createdAt).getTime() - new Date(right.createdAt).getTime();
      case 'highest':
        return right.totalAmount - left.totalAmount;
      case 'lowest':
        return left.totalAmount - right.totalAmount;
      default:
        return new Date(right.createdAt).getTime() - new Date(left.createdAt).getTime();
    }
  };
};

const getSearchText = (order: any) => {
  const itemNames = (order.items ?? []).map((item: any) => item.title ?? item.product?.title ?? '').join(' ');
  return [order.orderNumber, order.invoiceNumber, order.status, order.paymentMethod, itemNames].join(' ').toLowerCase();
};

const loadOwnedOrder = async (orderId: string, userId: string, role?: string) => {
  const order = await OrderModel.findById(orderId).populate(orderPopulate as any);
  if (!order) {
    throw new ApiError(404, 'Order not found');
  }

  if (role !== 'admin' && String(order.user) !== userId) {
    throw new ApiError(403, 'You can only access your own orders');
  }

  return order;
};

const buildInvoicePdf = (order: any, response: Response) => {
  const doc = new PDFDocument({ size: 'A4', margin: 44 });

  response.setHeader('Content-Type', 'application/pdf');
  response.setHeader('Content-Disposition', `attachment; filename="${order.invoiceNumber}.pdf"`);

  doc.pipe(response);

  doc.roundedRect(44, 44, 60, 60, 14).fillAndStroke('#C9A227', '#C9A227');
  doc.fillColor('#FFFFFF').fontSize(18).font('Helvetica-Bold').text('SRG', 56, 64, { width: 36, align: 'center' });

  doc.fillColor('#1A1A1A').font('Helvetica-Bold').fontSize(20).text('Shree Radhika Gems', 122, 46);
  doc.fillColor('#6B7280').font('Helvetica').fontSize(10).text('Premium Certified Gemstone House', 122, 72);
  doc.text('Jaipur, Rajasthan, India', 122, 86);

  doc.fillColor('#C9A227').font('Helvetica-Bold').fontSize(18).text('INVOICE', 420, 50, { align: 'right' });
  doc.fillColor('#374151').font('Helvetica').fontSize(10)
    .text(`Invoice #: ${order.invoiceNumber}`, 360, 74, { align: 'right' })
    .text(`Order #: ${order.orderNumber}`, 360, 88, { align: 'right' })
    .text(`Order Date: ${new Date(order.createdAt).toLocaleDateString()}`, 360, 102, { align: 'right' });

  doc.moveTo(44, 128).lineTo(551, 128).strokeColor('#E5E7EB').stroke();

  const customer = order.user;
  doc.fillColor('#1A1A1A').font('Helvetica-Bold').fontSize(12).text('Bill To', 44, 142);
  doc.fillColor('#374151').font('Helvetica').fontSize(10)
    .text(customer?.name ?? order.shippingAddress.name, 44, 160)
    .text(customer?.email ?? '', 44, 174)
    .text(order.shippingAddress.line1, 44, 188)
    .text([order.shippingAddress.city, order.shippingAddress.state, order.shippingAddress.country, order.shippingAddress.postalCode].filter(Boolean).join(', '), 44, 202);

  doc.fillColor('#1A1A1A').font('Helvetica-Bold').fontSize(12).text('Payment', 360, 142);
  doc.fillColor('#374151').font('Helvetica').fontSize(10)
    .text(`Method: ${order.paymentMethod}`, 360, 160)
    .text(`Status: ${order.paymentStatus}`, 360, 174)
    .text(`Tracking: ${order.trackingNumber ?? 'Pending'}`, 360, 188)
    .text(`Courier: ${order.courierName ?? 'Not assigned'}`, 360, 202);

  let y = 244;
  doc.fillColor('#1A1A1A').font('Helvetica-Bold').fontSize(12).text('Products', 44, y);
  y += 18;

  doc.rect(44, y, 507, 22).fill('#F8F3E8');
  doc.fillColor('#1A1A1A').font('Helvetica-Bold').fontSize(9)
    .text('Product', 52, y + 7)
    .text('Qty', 320, y + 7)
    .text('Unit Price', 370, y + 7)
    .text('Total', 460, y + 7);

  y += 28;
  doc.font('Helvetica').fontSize(9);
  (order.items ?? []).forEach((item: any) => {
    doc.fillColor('#374151').text(item.title, 52, y, { width: 250 });
    doc.text(String(item.quantity), 320, y);
    doc.text(`₹${Number(item.price).toLocaleString()}`, 370, y);
    doc.text(`₹${Number(item.subtotal).toLocaleString()}`, 460, y);
    y += 24;
  });

  y += 8;
  doc.moveTo(320, y).lineTo(551, y).strokeColor('#E5E7EB').stroke();
  y += 14;
  doc.font('Helvetica').fontSize(10).fillColor('#374151')
    .text(`Subtotal`, 350, y)
    .text(`₹${Number(order.subtotal).toLocaleString()}`, 470, y, { align: 'right' });
  y += 16;
  doc.text(`Shipping`, 350, y)
    .text(`₹${Number(order.shippingAmount).toLocaleString()}`, 470, y, { align: 'right' });
  y += 16;
  doc.text(`Tax`, 350, y)
    .text(`₹${Number(order.taxAmount).toLocaleString()}`, 470, y, { align: 'right' });
  y += 18;
  doc.font('Helvetica-Bold').fillColor('#1A1A1A').text(`Grand Total`, 350, y)
    .text(`₹${Number(order.totalAmount).toLocaleString()}`, 470, y, { align: 'right' });

  doc.moveTo(44, 740).lineTo(551, 740).strokeColor('#E5E7EB').stroke();
  doc.fillColor('#6B7280').font('Helvetica').fontSize(9)
    .text('This invoice was generated by Shree Radhika Gems and includes order-level payment and shipping details.', 44, 752, { width: 507, align: 'center' });

  doc.end();
};

export const getMyOrders = async (request: AuthenticatedRequest, response: Response, next: Function) => {
  try {
    const { search = '', status = 'all', sort = 'latest', page = 1, limit = 6 } = request.query as Record<string, string>;
    const orders = await OrderModel.find({ user: request.user?.id }).populate(orderPopulate as any);
    const normalized = orders.map(normalize);

    const filtered = normalized.filter((order) => {
      const matchesStatus = status === 'all' || order.status === status;
      const matchesSearch = !search.trim() || getSearchText(order).includes(search.trim().toLowerCase());
      return matchesStatus && matchesSearch;
    }).sort(compareOrders(sort));

    const currentPage = Math.max(Number(page) || 1, 1);
    const pageSize = Math.min(Math.max(Number(limit) || 6, 1), 50);
    const start = (currentPage - 1) * pageSize;
    const paginated = filtered.slice(start, start + pageSize);

    response.json({
      success: true,
      data: {
        orders: paginated,
        total: filtered.length,
        page: currentPage,
        limit: pageSize,
        totalPages: Math.max(Math.ceil(filtered.length / pageSize), 1)
      }
    });
  } catch (error) {
    next(error);
  }
};

export const getOrderById = async (request: AuthenticatedRequest, response: Response, next: Function) => {
  try {
    const orderId = String(request.params.id);
    const order = await loadOwnedOrder(orderId, String(request.user?.id), request.user?.role);
    response.json({ success: true, data: normalize(order) });
  } catch (error) {
    next(error);
  }
};

export const cancelOrder = async (request: AuthenticatedRequest, response: Response, next: Function) => {
  try {
    const { reason } = request.body as { reason?: string };
    if (!reason?.trim()) {
      throw new ApiError(400, 'Cancellation reason is required');
    }

    const order = await loadOwnedOrder(String(request.params.id), String(request.user?.id), request.user?.role);
    if (!cancellableStatuses.has(order.status)) {
      throw new ApiError(400, 'This order cannot be cancelled at its current status');
    }

    const orderItems = await OrderItemModel.find({ _id: { $in: order.items } }).populate('product');
    await Promise.all(orderItems.map(async (item: any) => {
      if (item.product?._id) {
        await ProductModel.updateOne({ _id: item.product._id }, { $inc: { stock: item.quantity } });
      }
    }));

    order.status = 'cancelled';
    order.cancellationReason = reason.trim();
    order.cancelledAt = new Date();
    await order.save();

    const refreshedOrder = await OrderModel.findById(order._id).populate(orderPopulate as any);
    response.json({ success: true, data: normalize(refreshedOrder) });
  } catch (error) {
    next(error);
  }
};

export const reorderOrder = async (request: AuthenticatedRequest, response: Response, next: Function) => {
  try {
    const order = await loadOwnedOrder(String(request.params.id), String(request.user?.id), request.user?.role);
    const orderItems = await OrderItemModel.find({ _id: { $in: order.items } }).populate('product');

    const availableItems: Array<Record<string, unknown>> = [];
    const unavailableItems: Array<Record<string, unknown>> = [];

    orderItems.forEach((item: any) => {
      const product = item.product as any;
      if (!product || product.isActive === false || product.stock <= 0) {
        unavailableItems.push({
          productId: product?._id ? String(product._id) : item.product,
          title: item.title,
          reason: 'Unavailable'
        });
        return;
      }

      availableItems.push({
        id: String(product._id),
        title: product.title,
        slug: product.slug,
        price: Number(product.salePrice ?? product.price),
        quantity: item.quantity,
        image: product.images?.[0]?.url ?? item.image ?? '',
        category: product.category,
        stock: product.stock
      });
    });

    response.json({
      success: true,
      data: {
        order: normalize(order),
        availableItems,
        unavailableItems
      }
    });
  } catch (error) {
    next(error);
  }
};

export const getOrderInvoice = async (request: AuthenticatedRequest, response: Response, next: Function) => {
  try {
    const order = await loadOwnedOrder(String(request.params.id), String(request.user?.id), request.user?.role);
    if (!order.invoiceNumber) {
      order.invoiceNumber = `INV-${order.orderNumber}`;
      await order.save();
    }

    buildInvoicePdf(normalize(order), response);
  } catch (error) {
    next(error);
  }
};