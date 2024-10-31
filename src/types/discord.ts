export interface DiscordUser {
  username: string;
  globalName: string;
  avatarURL: string;
  bannerURL?: string;
  avatarDecorationURL?: string;
  createdAt: string;
}

export interface LanyardData {
  discord_status: string;
  activities: Array<{
    name: string;
    type: number;
    state?: string;
    details?: string;
    assets?: {
      large_image?: string;
      large_text?: string;
    };
  }>;
  spotify?: {
    song: string;
    artist: string;
    album_art_url: string;
  };
}

export interface LanyardResponse {
  success: boolean;
  data: LanyardData;
}