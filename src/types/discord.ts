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
    id: string;
    name: string;
    type: number;
    state?: string;
    details?: string;
    application_id?: string;
    timestamps?: {
      start?: number;
      end?: number;
    };
    assets?: {
      large_image?: string;
      large_text?: string;
      small_image?: string;
      small_text?: string;
    };
    created_at: number;
  }>;
  spotify?: {
    timestamps: {
      start: number;
      end: number;
    };
    album: string;
    album_art_url: string;
    artist: string;
    song: string;
    track_id: string;
  };
}

export interface LanyardResponse {
  success: boolean;
  data: LanyardData;
}