"use client"
import Image from "next/image";
import { useRouter } from "next/navigation";

const ProfilePage = () => {
  const router = useRouter();

  const handleContactClick = () => {
    router.push("/contact");
  };

  return (
    <div className="bg-gray-100 min-h-screen">
    

      {/* Main Content */}
      <main className="container mx-auto px-4 py-8">
        <div className="flex flex-col lg:flex-row items-start gap-8">
          {/* Bio Section */}
          <section className="lg:w-2/3 bg-white rounded-lg shadow-md p-6">
            <h2 className="text-2xl font-semibold text-blue-800 mb-4">Biography</h2>
            <p className="mb-4">
              Hello! My name is Frederic Fontaine, and I hold the callsign <strong>F4HEC</strong>.
              I’m a licensed HAM Radio operator since 2010, based in France. I was born in 1966
              into a farming family in Indre-et-Loire (dept. 37), where I now run a 370-acre cereal
              production property near St Maure de Touraine.
            </p>
            <p className="mb-4">
              My first experiences with radio began between 1975 and 1980 when I listened to strange
              voices on an old lamp receiver. In 1984, during the CB boom, I started with a 2-watt FM
              TRX. That’s when I discovered DXing and SSB. Although I stopped in 1992, I returned to
              the hobby in 2010, adapting to modern technologies like computer clusters, remote
              systems, and digital modes.
            </p>
            <p className="mb-4">
              I enjoy island activations and have operated with callsigns such as JD1BOX, MJ/F4HEC, MU/F4HEC,
              KH2/F4HEC, KH0/F4HEC, and TO5FP. Recently, I announced that I will be <strong>FP/F4HEC</strong>
              from St. Pierre Island between February 16–25, 2025.
            </p>
            <p className="mb-6">
              Outside of HAM radio, I love entomology and cooking. I planted 200 truffle oaks in 2004
              and look forward to enjoying my first truffles in the coming years.
            </p>
            <button
              onClick={handleContactClick}
              className="bg-blue-800 text-white px-6 py-2 rounded-md hover:bg-blue-700 transition"
            >
              Contact Me
            </button>
          </section>

          {/* Image Gallery Section */}
          <section className="lg:w-1/3 bg-white rounded-lg shadow-md p-6">
           
            <div className="grid grid-cols-2 gap-4">
              <Image
                src="https://images.ktmguide.com.np/fe28bd56-59b4-4f06-b851-b37574df9737.jpg"
                alt="HAM Radio 1"
                width={150}
                height={150}
                className="rounded-md object-cover"
              />
              <Image
                src="https://images.ktmguide.com.np/8c692096-6c83-4e4b-a170-8d0ecab78d93.jpg"
                alt="HAM Radio 2"
                width={150}
                height={150}
                className="rounded-md object-cover"
              />
              <Image
                src="https://images.ktmguide.com.np/44e2774a-1a06-4ad1-bf03-f2c6fbcb1036.jpg"
                alt="HAM Radio 3"
                width={150}
                height={150}
                className="rounded-md object-cover"
              />
              <Image
                src="https://images.ktmguide.com.np/566bbf5e-f5bd-4190-b772-388851c7a319.jpeg"
                alt="HAM Radio 4"
                width={150}
                height={150}
                className="rounded-md object-cover"
              />
            </div>
          </section>
        </div>
      </main>

   
    </div>
  );
};

export default ProfilePage;
