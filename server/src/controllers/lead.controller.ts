import { Request, Response } from 'express';
import { Lead } from '../models/Lead';
import { asyncHandler } from '../utils/asyncHandler';
import { AppError } from '../utils/AppError';
import { AuthRequest } from '../interfaces';

export const getLeads = asyncHandler(async (req: AuthRequest, res: Response) => {
  const { status, source, search, sort, page = '1', limit = '10' } = req.query;

  const query: any = {};

  // Filters
  if (status) query.status = status;
  if (source) query.source = source;

  // Search by Name or Email
  if (search) {
    query.$or = [
      { name: { $regex: search, $options: 'i' } },
      { email: { $regex: search, $options: 'i' } },
    ];
  }

  // Role based access - Sales User only sees assigned or created leads, Admin sees all
  if (req.user?.role === 'Sales User') {
    query.$or = [
      ...(query.$or || []),
      { createdBy: req.user._id },
      { assignedTo: req.user._id }
    ];
    // We need an AND condition if there's already an OR (like search)
    if (search) {
      const searchOr = query.$or;
      delete query.$or;
      query.$and = [
        { $or: searchOr },
        { $or: [{ createdBy: req.user._id }, { assignedTo: req.user._id }] }
      ];
    }
  }

  // Sorting
  let sortOption: any = { createdAt: -1 }; // default latest
  if (sort === 'oldest') {
    sortOption = { createdAt: 1 };
  }

  // Pagination
  const pageNum = parseInt(page as string, 10);
  const limitNum = parseInt(limit as string, 10);
  const skip = (pageNum - 1) * limitNum;

  const total = await Lead.countDocuments(query);
  const leads = await Lead.find(query)
    .sort(sortOption)
    .skip(skip)
    .limit(limitNum)
    .populate('createdBy', 'name email')
    .populate('assignedTo', 'name email');

  res.status(200).json({
    success: true,
    data: leads,
    pagination: {
      page: pageNum,
      limit: limitNum,
      total,
      pages: Math.ceil(total / limitNum),
    },
  });
});

export const getLead = asyncHandler(async (req: AuthRequest, res: Response) => {
  const lead = await Lead.findById(req.params.id)
    .populate('createdBy', 'name email')
    .populate('assignedTo', 'name email');

  if (!lead) {
    throw new AppError('Lead not found', 404);
  }

  if (
    req.user?.role === 'Sales User' &&
    lead.createdBy.toString() !== req.user._id &&
    lead.assignedTo?.toString() !== req.user._id
  ) {
    throw new AppError('Not authorized to access this lead', 403);
  }

  res.status(200).json({ success: true, data: lead });
});

export const createLead = asyncHandler(async (req: AuthRequest, res: Response) => {
  req.body.createdBy = req.user?._id;

  const lead = await Lead.create(req.body);

  res.status(201).json({ success: true, data: lead });
});

export const updateLead = asyncHandler(async (req: AuthRequest, res: Response) => {
  let lead = await Lead.findById(req.params.id);

  if (!lead) {
    throw new AppError('Lead not found', 404);
  }

  if (
    req.user?.role === 'Sales User' &&
    lead.createdBy.toString() !== req.user._id &&
    lead.assignedTo?.toString() !== req.user._id
  ) {
    throw new AppError('Not authorized to update this lead', 403);
  }

  lead = await Lead.findByIdAndUpdate(req.params.id, req.body, {
    new: true,
    runValidators: true,
  });

  res.status(200).json({ success: true, data: lead });
});

export const deleteLead = asyncHandler(async (req: AuthRequest, res: Response) => {
  const lead = await Lead.findById(req.params.id);

  if (!lead) {
    throw new AppError('Lead not found', 404);
  }

  // Only Admin can delete
  if (req.user?.role !== 'Admin') {
    throw new AppError('Not authorized to delete leads', 403);
  }

  await lead.deleteOne();

  res.status(200).json({ success: true, data: {} });
});
