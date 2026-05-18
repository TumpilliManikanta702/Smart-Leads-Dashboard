import { create } from 'zustand';
import { api } from '../services/api';
import type { Lead, PaginationInfo } from '../types';
import toast from 'react-hot-toast';
import axios from 'axios';

interface Filters {
  status?: string;
  source?: string;
  search?: string;
  sort?: string;
  page: number;
}

interface LeadState {
  leads: Lead[];
  pagination: PaginationInfo | null;
  isLoading: boolean;
  filters: Filters;
  setFilters: (filters: Partial<Filters>) => void;
  fetchLeads: () => Promise<void>;
  deleteLead: (id: string) => Promise<boolean>;
  createLead: (data: Partial<Lead>) => Promise<boolean>;
  updateLead: (id: string, data: Partial<Lead>) => Promise<boolean>;
}

export const useLeadStore = create<LeadState>((set, get) => ({
  leads: [],
  pagination: null,
  isLoading: false,
  filters: {
    page: 1,
    sort: 'latest',
  },
  setFilters: (newFilters) => {
    set({ filters: { ...get().filters, ...newFilters, page: newFilters.page || 1 } });
    get().fetchLeads();
  },
  fetchLeads: async () => {
    set({ isLoading: true });
    try {
      const { filters } = get();
      const params = new URLSearchParams();
      if (filters.status) params.append('status', filters.status);
      if (filters.source) params.append('source', filters.source);
      if (filters.search) params.append('search', filters.search);
      if (filters.sort) params.append('sort', filters.sort);
      params.append('page', filters.page.toString());

      const response = await api.get(`/leads?${params.toString()}`);
      set({ leads: response.data.data, pagination: response.data.pagination });
    } catch (error) {
      if (axios.isAxiosError(error)) {
        toast.error(error.response?.data?.error || 'Failed to fetch leads');
      } else {
        toast.error('Failed to fetch leads');
      }
    } finally {
      set({ isLoading: false });
    }
  },
  deleteLead: async (id) => {
    try {
      await api.delete(`/leads/${id}`);
      get().fetchLeads();
      toast.success('Lead deleted successfully');
      return true;
    } catch (error) {
      if (axios.isAxiosError(error)) {
        toast.error(error.response?.data?.error || 'Failed to delete lead');
      } else {
        toast.error('Failed to delete lead');
      }
      return false;
    }
  },
  createLead: async (data) => {
    try {
      await api.post('/leads', data);
      get().fetchLeads();
      toast.success('Lead created successfully');
      return true;
    } catch (error) {
      if (axios.isAxiosError(error)) {
        toast.error(error.response?.data?.error || 'Failed to create lead');
      } else {
        toast.error('Failed to create lead');
      }
      return false;
    }
  },
  updateLead: async (id, data) => {
    try {
      await api.put(`/leads/${id}`, data);
      get().fetchLeads();
      toast.success('Lead updated successfully');
      return true;
    } catch (error) {
      if (axios.isAxiosError(error)) {
        toast.error(error.response?.data?.error || 'Failed to update lead');
      } else {
        toast.error('Failed to update lead');
      }
      return false;
    }
  },
}));
