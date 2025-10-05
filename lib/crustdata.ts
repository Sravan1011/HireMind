import axios, { AxiosResponse } from "axios";

const BASE_URL = "https://api.crustdata.com";

export interface Person {
  id: string;
  full_name: string;
  title: string;
  company_name: string;
  location_city?: string;
  location_country?: string;
  linkedin_url?: string;
}

interface Company {
  id: string;
  name: string;
  domain?: string;
  industry?: string;
  location_city?: string;
  location_country?: string;
  linkedin_url?: string;
}

interface CrustdataResponse<T> {
  data: T[];
  total: number;
  page?: number;
  size?: number;
}

export async function searchPeople(
  query: string
): Promise<CrustdataResponse<Person> | null> {
  try {
    const response: AxiosResponse<CrustdataResponse<Person>> = await axios.get(
      `${BASE_URL}/people/search`,
      {
        headers: {
          Authorization: `Bearer ${process.env.NEXT_PUBLIC_CRUSTDATA_API_KEY}`,
        },
        params: {
          q: query, // free-text search
          size: 10, // limit results
        },
      }
    );

    return response.data;
  } catch (error: any) {
    console.error(
      "Crustdata API Error:",
      error.response?.data || error.message
    );
    return null;
  }
}

export async function searchCompanies(
  query: string
): Promise<CrustdataResponse<Company> | null> {
  try {
    const response: AxiosResponse<CrustdataResponse<Company>> = await axios.get(
      `${BASE_URL}/companies/search`,
      {
        headers: {
          Authorization: `Bearer ${process.env.NEXT_PUBLIC_CRUSTDATA_API_KEY}`,
        },
        params: {
          q: query,
          size: 10,
        },
      }
    );

    return response.data;
  } catch (error: any) {
    console.error(
      "Crustdata API Error:",
      error.response?.data || error.message
    );
    return null;
  }
}
