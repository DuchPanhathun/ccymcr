export interface NetworkMember {
  id: string;
  slug: string;
  name: string;
  name_km?: string;
  description?: string;
  description_km?: string;
  vision?: string;
  vision_km?: string;
  goals?: string[];
  goals_km?: string[];
  target_area?: string;
  target_area_km?: string;
  province: string;
  province_km?: string;
  category: string;
  category_km?: string;
  country: string;
  country_km?: string;
  focus: string;
  focus_km?: string;
  contact_email: string;
  image_url?: string;
  member_type: 'network-member' | 'child-youth-club';
  created_at: string;
  updated_at: string;
}

export interface NetworkMemberTeam {
  id: string;
  network_member_id: string;
  name: string;
  name_km?: string;
  gender?: 'male' | 'female' | 'other';
  position: string;
  position_km?: string;
  notes?: string;
  notes_km?: string;
  sort_order: number;
  created_at: string;
  updated_at: string;
}

export interface NetworkMemberWithTeam extends NetworkMember {
  team?: NetworkMemberTeam[];
}
