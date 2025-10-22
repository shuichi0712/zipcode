import { Request, Response } from 'express';
import axios from 'axios';

export const getAddressFromZipcode = async (req: Request, res: Response) => {
  const { zipcode } = req.params;

  // Validate zipcode format (Japanese zipcode: 7 digits)
  if (!zipcode || !/^\d{7}$/.test(zipcode)) {
    return res.status(400).json({ error: 'Invalid zipcode format. Expected 7 digits.' });
  }

  try {
    // Use zipcloud API to get address from zipcode
    const response = await axios.get(`https://zipcloud.ibsnet.co.jp/api/search`, {
      params: { zipcode }
    });

    if (response.data.status !== 200) {
      return res.status(404).json({ error: 'Zipcode not found' });
    }

    const result = response.data.results[0];
    if (!result) {
      return res.status(404).json({ error: 'Address not found for this zipcode' });
    }

    const address = `${result.address1}${result.address2}${result.address3}`;

    res.json({
      zipcode,
      address,
      prefecture: result.address1,
      city: result.address2,
      town: result.address3
    });
  } catch (error) {
    console.error('Error fetching address:', error);
    res.status(500).json({ error: 'Failed to fetch address' });
  }
};
