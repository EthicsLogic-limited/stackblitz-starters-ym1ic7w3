import { useState } from "react";
import { Card, CardContent } from "@/components/ui/card";
import { motion } from "framer-motion";
import { Globe, Database, Mail, ShieldCheck, Cloud, Server, Lock, Cpu, HardDrive, Star } from "lucide-react";

const iconMap = {
  websites: <Globe className="inline w-4 h-4 mr-1 text-blue-600" />,
  storage: <HardDrive className="inline w-4 h-4 mr-1 text-green-600" />,
  bandwidth: <Cloud className="inline w-4 h-4 mr-1 text-sky-600" />,
  email: <Mail className="inline w-4 h-4 mr-1 text-purple-600" />,
  security: <ShieldCheck className="inline w-4 h-4 mr-1 text-red-600" />,
  server: <Server className="inline w-4 h-4 mr-1 text-gray-600" />,
  ssl: <Lock className="inline w-4 h-4 mr-1 text-emerald-600" />,
  cpu: <Cpu className="inline w-4 h-4 mr-1 text-orange-600" />,
  default: <Database className="inline w-4 h-4 mr-1 text-gray-500" />
};

const getIcon = (detail) => {
  const d = detail.toLowerCase();
  if (d.includes("website")) return iconMap.websites;
  if (d.includes("domain")) return iconMap.websites;
  if (d.includes("bandwidth")) return iconMap.bandwidth;
  if (d.includes("ssd") || d.includes("memory")) return iconMap.storage;
  if (d.includes("email")) return iconMap.email;
  if (d.includes("ssl")) return iconMap.ssl;
  if (d.includes("protection") || d.includes("malware")) return iconMap.security;
  if (d.includes("server")) return iconMap.server;
  if (d.includes("node.js") || d.includes("python") || d.includes("ruby") || d.includes("git")) return iconMap.cpu;
  return iconMap.default;
};

const packages = [
  {
    name: "Starter Shared",
    badge: "Best for Starters",
    badgeColor: "bg-blue-200 text-blue-800 hover:bg-blue-400 hover:text-white",
    color: "bg-blue-100 border-blue-400",
    glow: false,
    price: { Monthly: "£3.99", Annually: "£38.28 – Save 20%", Biennially: "£62.16 – Save 35%", Triennially: "£71.64 – Save 50%" },
    details: [
      "Host up to 5 websites",
      "3 GB NVMe SSD",
      "Unmetered Bandwidth",
      "Unlimited Email Accounts",
      "Unlimited Free SSL",
      "1-Click WordPress Installer",
      "Daily Automatic Offsite Backups",
      "Unmetered DDoS Protection",
      "Live Malware Protection",
      "LiteSpeed Web Server",
      "Node.js, Python, Ruby, Git",
      "Softaculous",
      "Instant Setup & Activation"
    ],
    note: "Perfect for beginners and personal projects."
  },
  {
    name: "Pro Shared",
    badge: "Value Pick",
    badgeColor: "bg-green-200 text-green-800 hover:bg-green-400 hover:text-white",
    color: "bg-green-100 border-green-400",
    glow: false,
    price: { Monthly: "£6.49", Annually: "£62.28 – Save 20%", Biennially: "£101.28 – Save 35%", Triennially: "£116.64 – Save 50%" },
    details: [
      "Host up to 10 websites",
      "10 GB NVMe SSD",
      "Unmetered Bandwidth",
      "Unlimited Email Accounts",
      "Unlimited Free SSL",
      "1-Click WordPress Installer",
      "Daily Automatic Offsite Backups",
      "Unmetered DDoS Protection",
      "Live Malware Protection",
      "LiteSpeed Web Server",
      "Node.js, Python, Ruby, Git",
      "Softaculous",
      "Instant Setup & Activation"
    ],
    note: "Great for freelancers and growing businesses."
  },
  {
    name: "Elite Shared",
    badge: "Power Users",
    badgeColor: "bg-yellow-200 text-yellow-800 hover:bg-yellow-400 hover:text-white",
    color: "bg-yellow-100 border-yellow-400",
    glow: false,
    price: { Monthly: "£8.99", Annually: "£86.28 – Save 20%", Biennially: "£140.16 – Save 35%", Triennially: "£161.64 – Save 50%" },
    details: [
      "Host 20 websites",
      "20 GB NVMe SSD",
      "Unmetered Bandwidth",
      "Unlimited Email Accounts",
      "Unlimited Free SSL",
      "1-Click WordPress Installer",
      "Daily Automatic Offsite Backups",
      "Unmetered DDoS Protection",
      "Live Malware Protection",
      "LiteSpeed Web Server",
      "Node.js, Python, Ruby, Git",
      "Softaculous",
      "Instant Setup & Activation"
    ],
    note: "Built for high-traffic sites and agencies."
  },
  {
    name: "WP Starter",
    badge: "Best for Bloggers",
    badgeColor: "bg-pink-200 text-pink-800 hover:bg-pink-400 hover:text-white",
    color: "bg-pink-100 border-pink-400",
    glow: false,
    price: { Monthly: "£3.99", Annually: "£38.30 – Save 20%", Biennially: "£62.20 – Save 35%", Triennially: "£71.64 – Save 50%" },
    details: [
      "Bandwidth: 100 GB",
      "Memory: 25 GB",
      "Domains: 1",
      "Email Accounts: 10",
      "WordPress Installations: 1",
      "Unlimited Free SSL",
      "1-Click WordPress Installer",
      "Daily Automatic Offsite Backups",
      "Unmetered DDoS Protection",
      "Live Malware Protection",
      "LiteSpeed Web Server",
      "Node.js, Python, Ruby, Git",
      "Softaculous",
      "Instant Setup & Activation"
    ],
    note: "Best for bloggers & personal websites."
  },
  {
    name: "WP Growth (Most Popular)",
    badge: "Most Popular",
    badgeColor: "bg-purple-200 text-purple-800 hover:bg-purple-400 hover:text-white",
    color: "bg-purple-100 border-purple-400",
    glow: true,
    price: { Monthly: "£6.99", Annually: "£67.10 – Save 20%", Biennially: "£109.04 – Save 35%", Triennially: "£125.82 – Save 50%" },
    details: [
      "Bandwidth: 250 GB",
      "Memory: 60 GB",
      "Domains: 3",
      "Email Accounts: 25",
      "WordPress Installations: 3",
      "Unlimited Free SSL",
      "1-Click WordPress Installer",
      "Daily Automatic Offsite Backups",
      "Unmetered DDoS Protection",
      "Live Malware Protection",
      "LiteSpeed Web Server",
      "Softaculous",
      "Instant Setup & Activation"
    ],
    note: "Great for small businesses & freelancers."
  },
  {
    name: "WP Business Pro",
    badge: "Best for Enterprises",
    badgeColor: "bg-red-200 text-red-800 hover:bg-red-400 hover:text-white",
    color: "bg-red-100 border-red-400",
    glow: false,
    price: { Monthly: "£9.99", Annually: "£95.90 – Save 20%", Biennially: "£155.84 – Save 35%", Triennially: "£179.82 – Save 50%" },
    details: [
      "Memory: 120 GB",
      "Domains: 10",
      "Email Accounts: Unlimited",
      "WordPress Installations: Unlimited",
      "Unlimited Free SSL",
      "1-Click WordPress Installer",
      "Daily Automatic Offsite Backups",
      "Unmetered DDoS Protection",
      "Live Malware Protection",
      "LiteSpeed Web Server",
      "Node.js, Python, Ruby, Git",
      "Softaculous",
      "Instant Setup & Activation"
    ],
    note: "Perfect for e-commerce, agencies & high-traffic websites."
  }
];

export default function HostingPackages() {
  const [selected, setSelected] = useState(null);

  return (
    <div className="p-6">
      <h1 className="text-3xl font-bold text-center mb-8">Competitive Hosting Packages</h1>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {packages.map((pkg, index) => (
          <motion.div key={index} whileHover={{ scale: 1.05 }}>
            <Card
              className={`cursor-pointer shadow-lg rounded-2xl border hover:shadow-2xl ${pkg.color} ${pkg.glow ? "ring-4 ring-purple-400 animate-pulse" : ""}`}
              onClick={() => setSelected(selected === index ? null : index)}
            >
              <CardContent className="p-6">
                <div className="flex items-center justify-between mb-2">
                  <h2 className="text-xl font-semibold">{pkg.name}</h2>
                  <motion.span
                    whileHover={{ scale: 1.1, rotate: [0, -10, 10, 0] }}
                    transition={{ duration: 0.4 }}
                    className={`flex items-center text-xs font-bold px-2 py-1 rounded-full border border-gray-300 transition-colors duration-300 ${pkg.badgeColor}`}
                  >
                    <motion.div
                      animate={{ scale: [1, 1.3, 1] }}
                      transition={{ repeat: Infinity, duration: 2, ease: "easeInOut" }}
                    >
                      <Star className="w-3 h-3 mr-1 text-yellow-500" />
                    </motion.div>
                    {pkg.badge}
                  </motion.span>
                </div>
                <p className="text-gray-700 mb-2">Monthly: {pkg.price.Monthly}</p>
                <p className="text-gray-600 text-sm italic">{pkg.note}</p>

                {selected === index && (
                  <div className="mt-4 text-sm text-gray-700 space-y-1">
                    <h3 className="font-semibold mb-2">Full Pricing:</h3>
                    {Object.entries(pkg.price).map(([term, cost]) => (
                      <p key={term}>{term}: {cost}</p>
                    ))}
                    <h3 className="font-semibold mt-4 mb-2">Details:</h3>
                    <ul className="pl-1 space-y-1">
                      {pkg.details.map((d, i) => (
                        <li key={i} className="flex items-start">
                          {getIcon(d)} <span>{d}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                )}
              </CardContent>
            </Card>
          </motion.div>
        ))}
      </div>
    </div>
  );
}
// run `node index.js` in the terminal

console.log(`Hello Node.js v${process.versions.node}!`);
