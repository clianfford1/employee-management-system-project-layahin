
import { useCallback, useEffect, useState } from 'react'
import { supabase } from '@/lib/supabase'
import type { Employee, EmployeeFormValues } from '@/types/employee'
import { notifyTransaction } from '@/utils/notify'

const sortByFirstName = (list: Employee[]) =>
    [...list].sort((a, b) => a.f_name.localeCompare(b.f_name))

type FunctionResponse<T> = {
    data?: T
    error?: string
    success?: boolean
    migrated?: number
}

export function useEmployees() {
    const [employees, setEmployees] = useState<Employee[]>([])
    const [loading, setLoading] = useState(true)

    const loadEmployees = useCallback(async () => {
        setLoading(true)

        const { data, error } =
            await supabase.functions.invoke<FunctionResponse<Employee[]>>(
                'employee-privacy',
                { body: { action: 'list' } }
            )

        if (error || data?.error || !Array.isArray(data?.data)) {
            console.error('Failed to load employees:', error ?? data?.error)
            setLoading(false)
            return
        }

        setEmployees(sortByFirstName(data.data))
        setLoading(false)
    }, [])

    useEffect(() => {
        void loadEmployees()
    }, [loadEmployees])

    // Migrate existing phone numbers to encrypted values.
    const migratePhones = async () => {
        const { data, error } =
            await supabase.functions.invoke<FunctionResponse<never>>(
                'employee-privacy',
                { body: { action: 'migrate' } }
            )

        if (error || data?.error || typeof data?.migrated !== 'number') {
            console.error('Phone migration failed:', error ?? data)
            window.alert('Phone migration failed. Check the browser console.')
            return
        }

        window.alert(
            `Phone migration completed! ${data.migrated} phone number(s) encrypted.`
        )

        await loadEmployees()
    }

    const addEmployee = async (values: EmployeeFormValues) => {
        const { data, error } =
            await supabase.functions.invoke<FunctionResponse<Employee>>(
                'employee-privacy',
                { body: { action: 'add', values } }
            )

        const ok = !error && !!data?.data

        if (ok) {
            setEmployees((prev) => sortByFirstName([...prev, data.data!]))
        } else {
            console.error('Add employee failed:', error ?? data?.error)
        }

        notifyTransaction(ok, 'Employee added', 'Failed to add employee')
    }

    const updateEmployee = async (id: string, values: EmployeeFormValues) => {
        const { data, error } =
            await supabase.functions.invoke<FunctionResponse<Employee>>(
                'employee-privacy',
                { body: { action: 'update', id, values } }
            )

        const ok = !error && !!data?.data

        if (ok) {
            setEmployees((prev) =>
                sortByFirstName(
                    prev.map((emp) => emp.id === id ? data.data! : emp)
                )
            )
        } else {
            console.error('Update employee failed:', error ?? data?.error)
        }

        notifyTransaction(ok, 'Employee updated', 'Failed to update employee')
    }

    const deleteEmployee = async (id: string) => {
        const { data, error } =
            await supabase.functions.invoke<FunctionResponse<never>>(
                'employee-privacy',
                { body: { action: 'delete', id } }
            )

        const ok = !error && data?.success === true

        if (ok) {
            setEmployees((prev) => prev.filter((emp) => emp.id !== id))
        } else {
            console.error('Delete employee failed:', error ?? data?.error)
        }

        notifyTransaction(ok, 'Employee deleted', 'Failed to delete employee')
    }

    return {
        employees,
        loading,
        addEmployee,
        updateEmployee,
        deleteEmployee,
        migratePhones,
    }
}
