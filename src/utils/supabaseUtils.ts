import { typedSupabase } from '@/lib/supabase'
import { Memo, MemoFormData } from '@/types/memo'

export const supabaseUtils = {
  // 모든 메모 가져오기
  getMemos: async (): Promise<Memo[]> => {
    try {
      const { data, error } = await typedSupabase
        .from('memos')
        .select('*')
        .order('created_at', { ascending: false })

      if (error) {
        console.error('Error fetching memos:', error)
        throw error
      }

      // 데이터베이스 형식을 클라이언트 형식으로 변환
      return (data || []).map(memo => ({
        id: memo.id,
        title: memo.title,
        content: memo.content,
        category: memo.category,
        tags: memo.tags || [],
        createdAt: memo.created_at,
        updatedAt: memo.updated_at,
      }))
    } catch (error) {
      console.error('Failed to load memos from Supabase:', error)
      throw error
    }
  },

  // 메모 추가
  addMemo: async (formData: MemoFormData): Promise<Memo> => {
    try {
      const { data, error } = await typedSupabase
        .from('memos')
        .insert({
          title: formData.title,
          content: formData.content,
          category: formData.category,
          tags: formData.tags,
        })
        .select()
        .single()

      if (error) {
        console.error('Error adding memo:', error)
        throw error
      }

      // 데이터베이스 형식을 클라이언트 형식으로 변환
      return {
        id: data.id,
        title: data.title,
        content: data.content,
        category: data.category,
        tags: data.tags || [],
        createdAt: data.created_at,
        updatedAt: data.updated_at,
      }
    } catch (error) {
      console.error('Failed to add memo to Supabase:', error)
      throw error
    }
  },

  // 메모 업데이트
  updateMemo: async (id: string, formData: MemoFormData): Promise<Memo> => {
    try {
      const { data, error } = await typedSupabase
        .from('memos')
        .update({
          title: formData.title,
          content: formData.content,
          category: formData.category,
          tags: formData.tags,
        })
        .eq('id', id)
        .select()
        .single()

      if (error) {
        console.error('Error updating memo:', error)
        throw error
      }

      // 데이터베이스 형식을 클라이언트 형식으로 변환
      return {
        id: data.id,
        title: data.title,
        content: data.content,
        category: data.category,
        tags: data.tags || [],
        createdAt: data.created_at,
        updatedAt: data.updated_at,
      }
    } catch (error) {
      console.error('Failed to update memo in Supabase:', error)
      throw error
    }
  },

  // 메모 삭제
  deleteMemo: async (id: string): Promise<void> => {
    try {
      const { error } = await typedSupabase
        .from('memos')
        .delete()
        .eq('id', id)

      if (error) {
        console.error('Error deleting memo:', error)
        throw error
      }
    } catch (error) {
      console.error('Failed to delete memo from Supabase:', error)
      throw error
    }
  },

  // 특정 메모 가져오기
  getMemoById: async (id: string): Promise<Memo | null> => {
    try {
      const { data, error } = await typedSupabase
        .from('memos')
        .select('*')
        .eq('id', id)
        .single()

      if (error) {
        if (error.code === 'PGRST116') {
          // 데이터를 찾을 수 없음
          return null
        }
        console.error('Error fetching memo:', error)
        throw error
      }

      // 데이터베이스 형식을 클라이언트 형식으로 변환
      return {
        id: data.id,
        title: data.title,
        content: data.content,
        category: data.category,
        tags: data.tags || [],
        createdAt: data.created_at,
        updatedAt: data.updated_at,
      }
    } catch (error) {
      console.error('Failed to get memo by ID from Supabase:', error)
      throw error
    }
  },

  // 메모 검색
  searchMemos: async (query: string): Promise<Memo[]> => {
    try {
      const { data, error } = await typedSupabase
        .from('memos')
        .select('*')
        .or(`title.ilike.%${query}%,content.ilike.%${query}%`)
        .order('created_at', { ascending: false })

      if (error) {
        console.error('Error searching memos:', error)
        throw error
      }

      // 데이터베이스 형식을 클라이언트 형식으로 변환
      return (data || []).map(memo => ({
        id: memo.id,
        title: memo.title,
        content: memo.content,
        category: memo.category,
        tags: memo.tags || [],
        createdAt: memo.created_at,
        updatedAt: memo.updated_at,
      }))
    } catch (error) {
      console.error('Failed to search memos in Supabase:', error)
      throw error
    }
  },

  // 카테고리별 메모 필터링
  getMemosByCategory: async (category: string): Promise<Memo[]> => {
    try {
      let query = typedSupabase
        .from('memos')
        .select('*')

      if (category !== 'all') {
        query = query.eq('category', category)
      }

      const { data, error } = await query.order('created_at', { ascending: false })

      if (error) {
        console.error('Error fetching memos by category:', error)
        throw error
      }

      // 데이터베이스 형식을 클라이언트 형식으로 변환
      return (data || []).map(memo => ({
        id: memo.id,
        title: memo.title,
        content: memo.content,
        category: memo.category,
        tags: memo.tags || [],
        createdAt: memo.created_at,
        updatedAt: memo.updated_at,
      }))
    } catch (error) {
      console.error('Failed to get memos by category from Supabase:', error)
      throw error
    }
  },

  // 모든 메모 삭제
  clearAllMemos: async (): Promise<void> => {
    try {
      const { error } = await typedSupabase
        .from('memos')
        .delete()
        .neq('id', '00000000-0000-0000-0000-000000000000') // 모든 메모 삭제

      if (error) {
        console.error('Error clearing all memos:', error)
        throw error
      }
    } catch (error) {
      console.error('Failed to clear all memos from Supabase:', error)
      throw error
    }
  },
}