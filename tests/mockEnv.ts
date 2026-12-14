import { fetchProspectLists } from '../src';
import axios from 'axios';

jest.mock('axios');

describe('fetchProspectLists', () => {
  beforeEach(() => {
    jest.clearAllMocks();
  });

  it('should fetch prospect lists successfully', async () => {
    process.env.OPTAREACH_API_KEY = 'mock_api_key';
    const mockData = { data: [] };
    (axios.get as jest.Mock).mockResolvedValueOnce(mockData);

    const result = await fetchProspectLists();
    expect(result).toEqual(mockData);
  });

  it('should handle errors', async () => {
    process.env.OPTAREACH_API_KEY = 'mock_api_key';
    (axios.get as jest.Mock).mockRejectedValueOnce(new Error('Network Error'));

    await expect(fetchProspectLists()).rejects.toThrow('Network Error');
  });

  it('should throw error if API key is missing', async () => {
    delete process.env.OPTAREACH_API_KEY;
    await expect(fetchProspectLists()).rejects.toThrow('API key is required');
  });
});