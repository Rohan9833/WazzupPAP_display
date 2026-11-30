const DASHBOARD_IMAGES = {
  overview: '/Wazzup_PAP_Dashboard_Laptop_1.png',
  consent: '/Wazzup_PAP_Dashboard_Laptop_2.png',
  assessments: '/Wazzup_PAP_Dashboard_Laptop_3.png',
  reports: '/Wazzup_PAP_Dashboard_Laptop_4.png',
  reports: '/Wazzup_PAP_Dashboard_Laptop_4.png',
  1: '/Wazzup_PAP_Dashboard_Laptop_1.png',
  2: '/Wazzup_PAP_Dashboard_Laptop_2.png',
  3: '/Wazzup_PAP_Dashboard_Laptop_3.png',
  4: '/Wazzup_PAP_Dashboard_Laptop_4.png',
};

export default function LaptopDashboard({ className = '', view = 'overview' }) {
  const image = DASHBOARD_IMAGES[view] || DASHBOARD_IMAGES.overview;

  return (
    <div className={`${className} lg:h-full lg:w-full`}>
      <img
        src={image}
        alt="Wazzup PAP dashboard shown on a laptop"
        className="block h-auto w-full lg:h-full lg:object-contain"
        loading="lazy"
        decoding="async"
      />
    </div>
  );
}
