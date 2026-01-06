
import React from 'react';
import { 
  Store, 
  DollarSign, 
  ShoppingBag, 
  Coins, 
  Twitter, 
  Instagram, 
  Linkedin,
  Truck,
  Headset,
  ShieldCheck
} from 'lucide-react';

interface AboutPageProps {
  onNavigate: (view: any) => void;
}

const STATS = [
  { icon: <Store className="w-10 h-10" />, value: '10.5k', label: 'Sellers active our site', active: false },
  { icon: <DollarSign className="w-10 h-10" />, value: '33k', label: 'Monthly Product Sale', active: true },
  { icon: <ShoppingBag className="w-10 h-10" />, value: '45.5k', label: 'Customer active in our site', active: false },
  { icon: <Coins className="w-10 h-10" />, value: '25k', label: 'Anual gross sale in our site', active: false },
];

const TEAM = [
  {
    name: 'Tom Cruise',
    role: 'Founder & Chairman',
    image: 'https://images.unsplash.com/photo-1560250097-0b93528c311a?auto=format&fit=crop&q=80&w=400',
  },
  {
    name: 'Emma Watson',
    role: 'Managing Director',
    image: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&q=80&w=400',
  },
  {
    name: 'Will Smith',
    role: 'Product Designer',
    image: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?auto=format&fit=crop&q=80&w=400',
  },
];

const SERVICE_HIGHLIGHTS = [
  {
    icon: <Truck className="w-10 h-10" />,
    title: 'FREE AND FAST DELIVERY',
    desc: 'Free delivery for all orders over $140'
  },
  {
    icon: <Headset className="w-10 h-10" />,
    title: '24/7 CUSTOMER SERVICE',
    desc: 'Friendly 24/7 customer support'
  },
  {
    icon: <ShieldCheck className="w-10 h-10" />,
    title: 'MONEY BACK GUARANTEE',
    desc: 'We return money within 30 days'
  }
];

const AboutPage: React.FC<AboutPageProps> = ({ onNavigate }) => {
  return (
    <div className="max-w-7xl mx-auto px-4 py-16 animate-in fade-in slide-in-from-bottom-2 duration-700">
      {/* Breadcrumb */}
      <div className="mb-20 text-sm">
        <span className="text-zinc-500 cursor-pointer hover:text-black dark:hover:text-white" onClick={() => onNavigate('home')}>Home</span>
        <span className="text-zinc-500 mx-2">/</span>
        <span className="text-zinc-950 dark:text-white font-medium">About</span>
      </div>

      {/* Our Story Section */}
      <section className="flex flex-col lg:flex-row items-center gap-16 lg:gap-32 mb-32">
        <div className="flex-1 space-y-8">
          <h1 className="text-5xl font-semibold tracking-tight dark:text-white">Our Story</h1>
          <div className="space-y-6 text-base leading-relaxed text-zinc-800 dark:text-zinc-300">
            <p>
              Launched in 2015, Exclusive is South Asia's premier online shopping 
              marketplace with an active presence in Bangladesh. Supported 
              by a wide range of tailored marketing, data and service solutions, 
              Exclusive has 10,500 sellers and 300 brands and serves 3 
              millions customers across the region.
            </p>
            <p>
              Exclusive has more than 1 Million products to offer, growing at a 
              very fast. Exclusive offers a diverse assortment in categories 
              ranging from consumer.
            </p>
          </div>
        </div>
        <div className="flex-1 w-full rounded-sm overflow-hidden bg-[#EB5757] dark:bg-zinc-800 aspect-[5/4] lg:aspect-auto">
          <img 
            src="https://images.unsplash.com/photo-1556740738-b6a63e27c4df?auto=format&fit=crop&q=80&w=1200" 
            alt="Two women shopping with bags" 
            className="w-full h-full object-cover mix-blend-normal contrast-110"
          />
        </div>
      </section>

      {/* Stats Section */}
      <section className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 mb-32">
        {STATS.map((stat, idx) => (
          <div 
            key={idx} 
            className={`
              flex flex-col items-center justify-center p-8 rounded border transition-all duration-300
              ${stat.active 
                ? 'bg-[#DB4444] border-[#DB4444] text-white shadow-xl shadow-red-500/20' 
                : 'bg-white dark:bg-zinc-900 border-zinc-200 dark:border-zinc-800 hover:bg-[#DB4444] hover:text-white hover:border-[#DB4444] group'
              }
            `}
          >
            <div className={`
              w-16 h-16 rounded-full flex items-center justify-center mb-6 transition-colors
              ${stat.active 
                ? 'bg-white/30' 
                : 'bg-zinc-200 dark:bg-zinc-800 group-hover:bg-white/30'
              }
            `}>
              <div className={`
                w-10 h-10 rounded-full flex items-center justify-center
                ${stat.active 
                  ? 'bg-white text-[#DB4444]' 
                  : 'bg-black text-white group-hover:bg-white group-hover:text-[#DB4444]'
                }
              `}>
                {stat.icon}
              </div>
            </div>
            <h3 className="text-3xl font-bold mb-2">{stat.value}</h3>
            <p className="text-sm text-center font-medium opacity-80">{stat.label}</p>
          </div>
        ))}
      </section>

      {/* Team Section */}
      <section className="mb-32">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-10">
          {TEAM.map((member, idx) => (
            <div key={idx} className="space-y-6 group">
              <div className="bg-[#F5F5F5] dark:bg-zinc-900 rounded overflow-hidden aspect-[4/5] flex items-end justify-center pt-8">
                <img 
                  src={member.image} 
                  alt={member.name} 
                  className="max-h-full max-w-full object-contain grayscale group-hover:grayscale-0 transition-all duration-500"
                />
              </div>
              <div className="space-y-2">
                <h3 className="text-3xl font-medium tracking-wide dark:text-white">{member.name}</h3>
                <p className="text-sm text-zinc-600 dark:text-zinc-400">{member.role}</p>
                <div className="flex gap-4 pt-2">
                  <Twitter className="w-5 h-5 cursor-pointer hover:text-[#DB4444] transition-colors" />
                  <Instagram className="w-5 h-5 cursor-pointer hover:text-[#DB4444] transition-colors" />
                  <Linkedin className="w-5 h-5 cursor-pointer hover:text-[#DB4444] transition-colors" />
                </div>
              </div>
            </div>
          ))}
        </div>
        {/* Pagination Dots */}
        <div className="flex justify-center gap-3">
          {[...Array(5)].map((_, i) => (
            <div 
              key={i} 
              className={`w-3 h-3 rounded-full border-2 border-zinc-300 dark:border-zinc-700 cursor-pointer ${i === 2 ? 'bg-[#DB4444] border-[#DB4444]' : 'bg-zinc-300 dark:bg-zinc-700'}`} 
            />
          ))}
        </div>
      </section>

      {/* Service Highlights */}
      <section className="grid grid-cols-1 md:grid-cols-3 gap-12 text-center pb-16">
        {SERVICE_HIGHLIGHTS.map((item, idx) => (
          <div key={idx} className="flex flex-col items-center">
            <div className="w-20 h-20 rounded-full bg-zinc-200 dark:bg-zinc-800 flex items-center justify-center mb-6">
              <div className="w-14 h-14 rounded-full bg-black text-white flex items-center justify-center">
                {item.icon}
              </div>
            </div>
            <h4 className="text-xl font-bold mb-2 dark:text-white">{item.title}</h4>
            <p className="text-sm text-zinc-600 dark:text-zinc-400">{item.desc}</p>
          </div>
        ))}
      </section>
    </div>
  );
};

export default AboutPage;
