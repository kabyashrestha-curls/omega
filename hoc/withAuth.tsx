// hoc/withAuth.tsx

import { useEffect, FC } from 'react';
import { useRouter } from 'next/navigation';
import axios from 'axios';
import jwt, { JwtPayload } from 'jsonwebtoken';

interface Props {
  [key: string]: any;
}

const withAuth = (WrappedComponent: FC<Props>): FC<Props> => {
  const AuthComponent: FC<Props> = (props) => {
    const router = useRouter();

    useEffect(() => {
      const checkAuth = async () => {
        const token = localStorage.getItem('token');
        if (!token) {
          router.push('/login-page');
          return;
        }

        try {
          const decodedToken = jwt.decode(token) as JwtPayload | null;
          if (!decodedToken || Date.now() >= decodedToken.exp! * 1000) {
            localStorage.removeItem('token');
            router.push('/login-page');
            return;
          }

          const response = await axios.get('/api/check-auth', {
            headers: { Authorization: `Bearer ${token}` },
          });

          if (response.status !== 200) {
            throw new Error('Authentication failed');
          }
        } catch (error) {
          localStorage.removeItem('token');
          router.push('/login-page');
        }
      };

      // Initial check when the component mounts
      checkAuth();

      // Periodically check the token validity
      const intervalId = setInterval(checkAuth, 5 * 60 * 1000); // Check every 5 minutes

      // Cleanup interval on component unmount
      return () => clearInterval(intervalId);
    }, [router]);

    return <WrappedComponent {...props} />;
  };

  return AuthComponent;
};

export default withAuth;
