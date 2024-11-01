import { useEffect, useState } from "react";
import { Music2, Gamepad2 } from "lucide-react";
import type { LanyardData } from "../types/discord";

interface ActivityCardProps {
  t: {
    title: string;
    listening: string;
    playing: string;
    offline: string;
  };
}

export default function ActivityCard({ t }: ActivityCardProps) {
  const [activity, setActivity] = useState<LanyardData | null>(null);

  useEffect(() => {
    const fetchActivity = async () => {
      try {
        const res = await fetch(
          "https://api.lanyard.rest/v1/users/1103388964485869609"
        );
        const data = await res.json();
        setActivity(data.data);
      } catch (error) {
        console.error("Error fetching activity:", error);
      }
    };

    fetchActivity();
    const interval = setInterval(fetchActivity, 30000);
    return () => clearInterval(interval);
  }, []);

  if (!activity) return null;

  const spotify = activity.spotify;
  const gaming = activity.activities?.find((a) => a.type === 0);

  if (!spotify && !gaming) return null;

  return (
    <div className=" bg-white/10 rounded-xl p-6 backdrop-blur-sm">
      <h3 className="text-xl font-bold text-white mb-4">{t.title}</h3>
      <div className="space-y-4">
        {spotify && (
          <div className="flex items-center gap-4">
            <div className="flex-shrink-0">
              <Music2 className="w-8 h-8 text-green-500" />
            </div>
            <div>
              <p className="text-sm text-purple-200">{t.listening}</p>
              <p className="font-medium text-white">{spotify.song}</p>
              <p className="text-sm text-purple-300">{spotify.artist}</p>
            </div>
            {spotify.album_art_url && (
              <img
                src={spotify.album_art_url}
                alt={spotify.song}
                className="w-16 h-16 rounded-md ml-auto"
              />
            )}
          </div>
        )}
        {gaming && (
          <div className="flex items-center gap-4">
            <div className="flex-shrink-0">
              <Gamepad2 className="w-8 h-8 text-purple-500" />
            </div>
            <div>
              <p className="text-sm text-purple-200">{t.playing}</p>
              <p className="font-medium text-white">{gaming.name}</p>
              {gaming.details && (
                <p className="text-sm text-purple-300">{gaming.details}</p>
              )}
            </div>
            {gaming.assets?.large_image && (
              <img
                src={`https://cdn.discordapp.com/app-assets/${gaming.application_id}/${gaming.assets.large_image}.png`}
                alt={gaming.name}
                className="w-16 h-16 rounded-md ml-auto"
              />
            )}
          </div>
        )}
      </div>
    </div>
  );
}
