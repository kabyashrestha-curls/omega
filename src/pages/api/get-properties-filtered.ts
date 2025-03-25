import { NextApiRequest, NextApiResponse } from 'next';
import { query } from '../../lib/dbs'; // Assuming you have a query helper function

export default async function handler(req: NextApiRequest, res: NextApiResponse) {
  if (req.method !== 'GET') {
    return res.status(405).json({ error: `Method '${req.method}' Not Allowed` });
  }

  const { search, property_type, category, minPrice, maxPrice, minArea, maxArea, transactionType, city } = req.query;
  console.log('Query Params:', req.query); // Debugging query parameters received

  let queryText = 'SELECT * FROM properties WHERE 1=1'; 
  const queryParams: string[] = [];

  // Apply the search filter
  if (search && typeof search === 'string' && search.trim() !== '') {
    queryText += ` AND (title ILIKE $${queryParams.length + 1} OR description ILIKE $${queryParams.length + 1})`;
    queryParams.push(`%${search}%`);
    console.log('Search Filter Applied:', queryText); // Debugging applied search filter
  }

// Apply the city filter
if (city && typeof city === 'string' && city.trim() !== '') {
    queryText += ` AND location ILIKE $${queryParams.length + 1}`;
    queryParams.push(`%${city.trim()}%`);
    console.log('City Filter Applied:', queryText);
}



  // Apply the property type filter
  if (property_type && typeof property_type === 'string' && property_type.trim() !== '') {
    const propertyTypes = property_type.split(',').map(type => type.trim().toLowerCase());
    queryText += ` AND LOWER(property_type) IN (${propertyTypes.map((_, index) => `$${queryParams.length + index + 1}`).join(', ')})`;
    queryParams.push(...propertyTypes);
    console.log('Property Type Filter Applied:', queryText); // Debugging applied property type filter
  }

  // Apply the category filter
  if (category && typeof category === 'string' && category.trim() !== '') {
    const categories = category.split(',').map(cat => cat.trim().toLowerCase());
    queryText += ` AND LOWER(category) IN (${categories.map((_, index) => `$${queryParams.length + index + 1}`).join(', ')})`;
    queryParams.push(...categories);
    console.log('Category Filter Applied:', queryText); // Debugging applied category filter
  }

  // Apply the transaction type filter
  if (transactionType && typeof transactionType === 'string' && transactionType.trim() !== '') {
    queryText += ` AND LOWER(transaction_type) = LOWER($${queryParams.length + 1})`;
    queryParams.push(transactionType.trim());
    console.log('Transaction Type Filter Applied:', queryText); // Debugging applied transaction type filter
  }

  // Apply the price filters
  if (minPrice && typeof minPrice === 'string' && minPrice.trim() !== '') {
    queryText += ` AND price >= $${queryParams.length + 1}`;
    queryParams.push(minPrice);
    console.log('Min Price Filter Applied:', queryText); // Debugging applied min price filter
  }
  if (maxPrice && typeof maxPrice === 'string' && maxPrice.trim() !== '') {
    queryText += ` AND price <= $${queryParams.length + 1}`;
    queryParams.push(maxPrice);
    console.log('Max Price Filter Applied:', queryText); // Debugging applied max price filter
  }

  // Apply the area filters
  if (minArea && typeof minArea === 'string' && minArea.trim() !== '') {
    queryText += ` AND area >= $${queryParams.length + 1}`;
    queryParams.push(minArea);
    console.log('Min Area Filter Applied:', queryText); // Debugging applied min area filter
  }
  if (maxArea && typeof maxArea === 'string' && maxArea.trim() !== '') {
    queryText += ` AND area <= $${queryParams.length + 1}`;
    queryParams.push(maxArea);
    console.log('Max Area Filter Applied:', queryText); // Debugging applied max area filter
  }

  console.log('Final Query:', queryText); // Debugging final query
  console.log('Params:', queryParams); // Debugging final params

  try {
    const result = await query(queryText, queryParams);
    return res.status(200).json({ properties: result.rows });
  } catch (error) {
    console.error('Database Error:', error); // Debugging error during database query
    return res.status(500).json({ error: 'Internal Server Error' });
  }
}
