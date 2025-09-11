export interface Session {
  id: string;
  name: string;
  date: string;
  status: 'upcoming' | 'active' | 'completed';
  session_code: string;
}

export interface Student {
  id: string;
  first_name: string;
  last_name: string;
  email: string;
  phone: string;
  mentor: string;
  session_id: string;
  gender?: 'male' | 'female' | 'other'; // Added gender field
}
