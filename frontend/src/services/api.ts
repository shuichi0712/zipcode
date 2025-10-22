import axios from 'axios';
import { Member, AddressResponse } from '../types';

const API_BASE_URL = '/api';

export const memberApi = {
  create: async (member: Member) => {
    const response = await axios.post(`${API_BASE_URL}/members`, member);
    return response.data;
  },

  getAll: async () => {
    const response = await axios.get(`${API_BASE_URL}/members`);
    return response.data;
  }
};

export const zipcodeApi = {
  getAddress: async (zipcode: string): Promise<AddressResponse> => {
    const response = await axios.get(`${API_BASE_URL}/zipcode/${zipcode}`);
    return response.data;
  }
};
