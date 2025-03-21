import UpdateFavicon from '@/components/dashboard/UpdateFavicon';
import { ToastContainer } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';
import ContactForm from '@/components/dashboard/ContactForm';
import UpdateMetadata from '@/components/dashboard/UpdateMetada';


const MainPage = () => {
  return (
    <div className="min-h-screen bg-slate-900 text-slate-200 p-8 space-y-8">
      <div className="max-w-3xl mx-auto bg-slate-800 rounded-lg shadow-lg p-6">

        <ContactForm />
      </div>
      <div className="max-w-3xl mx-auto bg-slate-800 rounded-lg shadow-lg p-6">
      <UpdateMetadata></UpdateMetadata>
      </div>
      <div className="max-w-3xl mx-auto bg-slate-800 rounded-lg shadow-lg p-6">
        <UpdateFavicon />
      </div>
      <ToastContainer />
    </div>
  );
};

export default MainPage;
