/* eslint-disable no-unused-vars */
// @ts-nocheck
import dotenv from 'dotenv';
dotenv.config();
import { createClient } from '@supabase/supabase-js'
import { building } from '$app/environment';

// Reads SUPABASE_URL / SUPABASE_KEY from runtime environment variables.

// Skip client creation during `vite build`; the env vars only exist at runtime.
export const supabase = building
	? null
	: createClient(process.env.SUPABASE_URL, process.env.SUPABASE_KEY, {db: {schema: 'jobportal'}})