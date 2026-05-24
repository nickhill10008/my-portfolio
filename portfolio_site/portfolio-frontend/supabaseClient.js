import { createClient } from '@supabase/supabase-js'

const supabaseUrl = 'https://cfqeimxklcgmytsxluds.supabase.co'
const supabaseKey = 'sb_publishable_pLlgD8kQcbba0jukHPWghA_PGDji9h7eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6ImNmcWVpbXhrbGNnbXl0c3hsdWRzIiwicm9sZSI6ImFub24iLCJpYXQiOjE3NzM1NTc3MDMsImV4cCI6MjA4OTEzMzcwM30.0UUdjS-crVP6El69i6__VX3r9L8cOBGw_ew4z-bCQ3c'
export const supabase = createClient(supabaseUrl, supabaseKey)