import fetch from 'node-fetch';

/**
 * Fetch NIRF data for a given college name or ID.
 * @param {string} query - College name or ID
 * @returns {Promise<object|null>} - NIRF data or null if not found
 */
export async function fetchNirfData(query: string): Promise<any | null> {
  // TODO: Implement real NIRF data fetching (CSV/API/scraping)
  // For now, return mock data for integration testing
  const data = await fetchAllNirfData();
  const college = data.find(
    (c) => c.name.toLowerCase().includes(query.toLowerCase()) || c.shortName.toLowerCase() === query.toLowerCase()
  );
  return college || null;
}

/**
 * Fetch all NIRF data (simulate with mock data for now)
 * @returns {Promise<object[]>} - Array of NIRF college data
 */
export async function fetchAllNirfData(): Promise<any[]> {
  // TODO: Implement real NIRF data fetching for all colleges
  // For now, return mock data
  return [
    {
      name: 'Indian Institute of Technology Delhi',
      shortName: 'IIT Delhi',
      location: 'Hauz Khas, New Delhi',
      state: 'Delhi',
      city: 'New Delhi',
      establishedYear: 1961,
      type: 'Public',
      logoUrl: 'https://upload.wikimedia.org/wikipedia/en/f/fd/Indian_Institute_of_Technology_Delhi_Logo.svg',
      bannerUrl: 'https://images.unsplash.com/photo-1541339907198-e08756dedf3f?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&h=400',
      studentCount: 8000,
      nirfRank: 2,
      nirfScore: '88.96',
      description: 'IIT Delhi is one of the premier engineering institutions in India, known for its excellence in technical education and research.',
      website: 'https://home.iitd.ac.in/',
      contactEmail: 'info@iitd.ac.in'
    },
    {
      name: 'National Institute of Technology Jamshedpur',
      shortName: 'NIT Jamshedpur',
      location: 'Jamshedpur, Jharkhand',
      state: 'Jharkhand',
      city: 'Jamshedpur',
      establishedYear: 1960,
      type: 'Institute of National Importance',
      logoUrl: 'https://upload.wikimedia.org/wikipedia/en/1/12/National_Institute_of_Technology%2C_Jamshedpur_Logo.png',
      bannerUrl: 'https://images.unsplash.com/photo-1503264116251-35a269479413?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&h=400',
      studentCount: 6500,
      nirfRank: 101,
      nirfScore: '47.20',
      description: 'NIT Jamshedpur is a public technical and research university in Jharkhand, India, and an Institute of National Importance.',
      website: 'https://www.nitjsr.ac.in/',
      contactEmail: 'registrar@nitjsr.ac.in'
    },
    {
      name: 'National Institute of Technology Tiruchirappalli',
      shortName: 'NIT Trichy',
      location: 'Tiruchirappalli, Tamil Nadu',
      state: 'Tamil Nadu',
      city: 'Tiruchirappalli',
      establishedYear: 1964,
      type: 'Institute of National Importance',
      logoUrl: 'https://upload.wikimedia.org/wikipedia/en/9/9c/NIT_Trichy_Logo.png',
      bannerUrl: 'https://images.unsplash.com/photo-1553240841-6b9fbefb5c07?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&h=400',
      studentCount: 10000,
      nirfRank: 9,
      nirfScore: '69.71',
      description: 'NIT Trichy is one of the top NITs in India, known for academic excellence, research, and strong industry connections.',
      website: 'https://www.nitt.edu/',
      contactEmail: 'registrar@nitt.edu'
    },
    {
      name: 'National Institute of Technology Karnataka, Surathkal',
      shortName: 'NIT Surathkal',
      location: 'Mangalore, Karnataka',
      state: 'Karnataka',
      city: 'Surathkal',
      establishedYear: 1960,
      type: 'Institute of National Importance',
      logoUrl: 'https://upload.wikimedia.org/wikipedia/en/f/f1/NITK_Emblem.png',
      bannerUrl: 'https://images.unsplash.com/photo-1604335399105-b9d0f4f27632?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&h=400',
      studentCount: 8000,
      nirfRank: 12,
      nirfScore: '66.04',
      description: 'NIT Surathkal is one of the leading NITs in India, offering strong programs in engineering, technology, and sciences.',
      website: 'https://www.nitk.ac.in/',
      contactEmail: 'registrar@nitk.ac.in'
    },
    {
      name: 'National Institute of Technology Warangal',
      shortName: 'NIT Warangal',
      location: 'Warangal, Telangana',
      state: 'Telangana',
      city: 'Warangal',
      establishedYear: 1959,
      type: 'Institute of National Importance',
      logoUrl: 'https://upload.wikimedia.org/wikipedia/en/f/f7/NIT_Warangal_Logo.png',
      bannerUrl: 'https://images.unsplash.com/photo-1519682337058-a94d519337bc?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&h=400',
      studentCount: 7500,
      nirfRank: 21,
      nirfScore: '61.52',
      description: 'NIT Warangal is among the top NITs, known for its pioneering engineering programs and research contributions.',
      website: 'https://www.nitw.ac.in/',
      contactEmail: 'registrar@nitw.ac.in'
    }
  ];
}
