
import {
    createContext,
    useContext,
    useEffect,
    useState,
    type ReactNode,
} from 'react'
import type { Session, User } from '@supabase/supabase-js'
import { supabase } from '@/lib/supabase'

type AppRole = 'admin' | 'non-admin'

type AuthContextType = {
    session: Session | null
    user: User | null
    role: AppRole | null
    loading: boolean
    signOut: () => Promise<void>
}

const AuthContext = createContext<AuthContextType | undefined>(undefined)

export function AuthProvider({ children }: { children: ReactNode }) {
    const [session, setSession] = useState<Session | null>(null)
    const [role, setRole] = useState<AppRole | null>(null)
    const [loading, setLoading] = useState(true)

    useEffect(() => {
        let active = true

        const loadRole = async (userId: string) => {
            const { data, error } = await supabase
                .from('ems-users')
                .select('is_admin')
                .eq('id', userId)
                .single()
            
            console.log('Role lookup:', { userId, data, error })

            if (!active) return

            if (error || !data) {
                console.error('Could not load user role:', error?.message)
                setRole(null)
                return
            }

            setRole(data.is_admin ? 'admin' : 'non-admin')
        }

        const initialize = async () => {
            const { data, error } = await supabase.auth.getSession()

            if (!active) return

            if (error) {
                console.error(error.message)
                setLoading(false)
                return
            }

            setSession(data.session)

            if (data.session?.user) {
                await loadRole(data.session.user.id)
            }

            if (active) setLoading(false)
        }

        void initialize()

        const { data: { subscription } } =
            supabase.auth.onAuthStateChange((_event, newSession) => {
                if (!active) return

                setSession(newSession)
                setRole(null)

                if (!newSession) {
                    setLoading(false)
                    return
                }

                setLoading(true)

                setTimeout(() => {
                    if (!active) return

                    void loadRole(newSession.user.id).finally(() => {
                        if (active) setLoading(false)
                    })
                }, 0)
            })

        return () => {
            active = false
            subscription.unsubscribe()
        }
    }, [])

    const signOut = async () => {
        const { error } = await supabase.auth.signOut()
        if (error) throw error
    }

    return (
        <AuthContext.Provider
            value={{
                session,
                user: session?.user ?? null,
                role,
                loading,
                signOut,
            }}
        >
            {children}
        </AuthContext.Provider>
    )
}

export function useAuth() {
    const context = useContext(AuthContext)

    if (!context) {
        throw new Error('useAuth must be used inside AuthProvider')
    }

    return context
}