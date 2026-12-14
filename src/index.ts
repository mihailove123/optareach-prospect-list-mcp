import axios from 'axios';

const API_BASE_URL = 'https://optareach.com/api/v1';
const API_KEY = process.env.OPTAREACH_API_KEY;

const fetchProspectLists = async () => {
  if (!API_KEY || API_KEY === '') {
    throw new Error('API key is required');
  }
  try {
    const response = await axios.get(`${API_BASE_URL}/platforms/prospects/prospect-lists`, {
      headers: {
        'x-api-key': API_KEY,
      }
    });
    return response.data;
  } catch (error) {
    console.error('Error fetching prospect lists:', error);
    throw error;
  }
};

export { fetchProspectLists }; // Exported function