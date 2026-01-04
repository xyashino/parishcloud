import { supabase } from './supabase/client';

describe('data-access', () => {
  it('should have supabase client configured', () => {
    expect(supabase).toBeDefined();
  });
});
