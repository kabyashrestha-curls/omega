import jwt from 'jsonwebtoken';

const secret = process.env.JWT_SECRET || 'nabinkp';

interface Payload {
  id: number;
  email: string;
  name: string;
}

export const signToken = (payload: Payload) => {
  return jwt.sign(payload, secret, { expiresIn: '1h' });
};

export const verifyToken = (token: string) => {
  try {
    const decoded = jwt.verify(token, secret);
    console.log('Decoded Token:', decoded);
    return decoded;
  } catch (error) {
    console.error('Token verification error:', error);
    return null;
  }
};
