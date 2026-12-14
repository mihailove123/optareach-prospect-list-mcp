import { fetchProspectLists } from '../src';
import axios from 'axios';

jest.mock('axios');

describe('fetchProspectLists', () => {
  beforeAll(() => {
    process.env.OPTAREACH_API_KEY = 'mock_api_key';
  });

  it('should fetch prospect lists successfully', async () => {
    const mockData = { data: [] };
    (axios.get as jest.Mock).mockResolvedValue({
      data: mockData,
    }); // Ensuring we are mocking the Axios response correctly

    const result = await fetchProspectLists();
    expect(result).toEqual(mockData);
  });

  it('should handle errors', async () => {
    (axios.get as jest.Mock).mockRejectedValue(new Error('Network Error'));

    await expect(fetchProspectLists()).rejects.toThrow('Network Error');
  });

  it('should throw error if API key is missing', async () => {
    delete process.env.OPTAREACH_API_KEY;
    await expect(fetchProspectLists()).rejects.toThrow('API key is required');
  });

  it('should throw error if API key is invalid', async () => {
    process.env.OPTAREACH_API_KEY = '';
    await expect(fetchProspectLists()).rejects.toThrow('API key is required');
  });
});