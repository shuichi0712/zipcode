import { Router } from 'express';
import { getAddressFromZipcode } from '../controllers/zipcodeController';

const router = Router();

router.get('/zipcode/:zipcode', getAddressFromZipcode);

export default router;
