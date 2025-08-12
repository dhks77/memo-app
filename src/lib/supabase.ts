import { createClient } from '@supabase/supabase-js'

// Supabase 환경변수 확인
const supabaseUrl = "https://ushdrxjahtggsbhdzgnp.supabase.co"
const supabaseAnonKey = "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6InVzaGRyeGphaHRnZ3NiaGR6Z25wIiwicm9sZSI6ImFub24iLCJpYXQiOjE3NTQ5NzU3MDMsImV4cCI6MjA3MDU1MTcwM30.aKDSb52wAih6YwL0FiJXlGNP54wqGtuE1hjJACwOwow"

if (!supabaseUrl || !supabaseAnonKey) {
  throw new Error('Missing Supabase environment variables')
}

// Supabase 클라이언트 생성
export const supabase = createClient(supabaseUrl, supabaseAnonKey, {
  auth: {
    autoRefreshToken: true,
    persistSession: true,
    detectSessionInUrl: true
  }
})

// 데이터베이스 타입 정의 (memo.ts와 매핑)
export interface Database {
  public: {
    Tables: {
      memos: {
        Row: {
          id: string
          title: string
          content: string
          category: string
          tags: string[]
          created_at: string
          updated_at: string
        }
        Insert: {
          id?: string
          title: string
          content: string
          category: string
          tags?: string[]
          created_at?: string
          updated_at?: string
        }
        Update: {
          id?: string
          title?: string
          content?: string
          category?: string
          tags?: string[]
          created_at?: string
          updated_at?: string
        }
      }
    }
  }
}

// 타입이 적용된 Supabase 클라이언트
export const typedSupabase = supabase as ReturnType<typeof createClient<Database>>