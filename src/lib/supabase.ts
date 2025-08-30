import 'react-native-url-polyfill/auto';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { createClient } from '@supabase/supabase-js';

const supabaseUrl = 'https://zajuyztwrjjxmfclbyxo.supabase.co';
const supabaseAnonKey = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6InphanV5enR3cmpqeG1mY2xieXhvIiwicm9sZSI6ImFub24iLCJpYXQiOjE3NTY0MDU2NDcsImV4cCI6MjA3MTk4MTY0N30.dHq5soDpmgP3o5NEjvW1uu8l-2CoMUKuPZaH8PuMqF4';

export const supabase = createClient(supabaseUrl, supabaseAnonKey, {
  auth: {
    storage: AsyncStorage,
    autoRefreshToken: true,
    persistSession: true,
    detectSessionInUrl: false,
  },
});
