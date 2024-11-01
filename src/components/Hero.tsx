import { useEffect, useState } from "react";
import { Code, Youtube, Palette } from "lucide-react";
import type { DiscordUser } from "../types/discord";
import SocialLinks from "./SocialLinks";

interface HeroProps {
  t: {
    greeting: string;
    subtitle: string;
    contactButton: string;
    viewProjects: string;
    roles: {
      developer: string;
      youtuber: string;
      designer: string;
    };
  };
  children?: React.ReactNode;
}

export default function Hero({ t, children }: HeroProps) {
  const [userData, setUserData] = useState<DiscordUser | null>(null);

  useEffect(() => {
    fetch("https://api.mdcdev.me/v2/discord/users/1103388964485869609")
      .then((res) => res.json())
      .then((data) => setUserData(data));
  }, []);

  return (
    <section className="min-h-screen pt-20 bg-gradient-to-br from-purple-900 via-purple-800 to-purple-900">
      <div className="container mx-auto px-4 py-20">
        <div className="flex flex-col md:flex-row items-center justify-between">
          <div className="md:w-1/2 text-white">
            <h1 className="text-4xl md:text-6xl font-bold mb-6">
              {t.greeting} {userData?.globalName || "MDC"} 👋
            </h1>
            <p className="text-xl md:text-2xl mb-8 text-purple-200">
              {t.subtitle}
            </p>
            <div className="flex flex-wrap gap-4 mb-8">
              <SocialLinks />
            </div>

            <div className="flex flex-wrap gap-4 mb-8">
              <Skill icon={<Code size={24} />} text="Developer" />
              <Skill icon={<Youtube size={24} />} text="YouTuber" />
              <Skill icon={<Palette size={24} />} text="Designer" />
            </div>
            <div className="flex gap-4">
              <a
                href="#contact"
                className="bg-purple-500 hover:bg-purple-600 text-white px-8 py-3 rounded-lg font-medium transition-colors"
              >
                {t.contactButton}
              </a>
              <a
                href="#projects"
                className="bg-white/10 hover:bg-white/20 text-white px-8 py-3 rounded-lg font-medium transition-colors"
              >
                {t.viewProjects}
              </a>
            </div>
          </div>
          <div className="md:w-1/2 mt-12 md:mt-0">
            {userData?.avatarURL && (
              <div className="relative">
                <img
                  src={userData.avatarURL}
                  alt="Profile"
                  className="w-64 h-64 rounded-full border-4 border-purple-500 mx-auto"
                />
                <div className="absolute -bottom-4 left-1/2 -translate-x-1/2 bg-purple-500 px-4 py-2 rounded-full">
                  <DiscordStatus />
                </div>
              </div>
            )}
            <div className="mt-8">{children}</div>
          </div>
        </div>
      </div>
    </section>
  );
}

function Skill({ icon, text }: { icon: React.ReactNode; text: string }) {
  return (
    <div className="flex items-center gap-2 bg-white/10 px-4 py-2 rounded-lg">
      {icon}
      <span>{text}</span>
    </div>
  );
}

function DiscordStatus() {
  const [status, setStatus] = useState<string>("offline");

  useEffect(() => {
    const fetchStatus = async () => {
      try {
        const res = await fetch(
          "https://api.lanyard.rest/v1/users/1103388964485869609"
        );
        const data = await res.json();
        setStatus(data.data.discord_status);
      } catch (error) {
        console.error("Error fetching Discord status:", error);
      }
    };

    fetchStatus();
    const interval = setInterval(fetchStatus, 30000);
    return () => clearInterval(interval);
  }, []);

  const statusColors = {
    online: "bg-green-500",
    idle: "bg-yellow-500",
    dnd: "bg-red-500",
    offline: "bg-gray-500",
  };

  return (
    <div className="flex items-center gap-2 text-white">
      <div
        className={`w-3 h-3 rounded-full ${
          statusColors[status as keyof typeof statusColors]
        }`}
      />
      <span className="capitalize">{status}</span>
    </div>
  );
}
