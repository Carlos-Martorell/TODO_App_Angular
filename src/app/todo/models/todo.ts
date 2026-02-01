export interface Todo {
    id: string,
    description: string,
    done: boolean,
    createdAt: number,
}

export type FilterValue = 'all' | 'pending' | 'completed'

export const todoFilters = {
    ALL: 'all' as FilterValue,
    PENDING: 'pending' as FilterValue,
    COMPLETED: 'completed' as FilterValue
}