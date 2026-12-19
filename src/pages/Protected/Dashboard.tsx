
import { useEffect, useState } from 'react'
import {
    Box,
    Button,
    Heading,
    SimpleGrid,
    Stack,
    Text,
    Flex,
} from '@chakra-ui/react'
import { useNavigate } from 'react-router-dom'
import { LuUsers, LuUserCog, LuArrowRight } from 'react-icons/lu'
import { supabase } from '@/lib/supabase'
import { useAuth } from '@/contexts/AuthContext'

export default function Dashboard() {
    const navigate = useNavigate()
    const { role } = useAuth()
    const [employeeCount, setEmployeeCount] = useState(0)
    const [userCount, setUserCount] = useState(0)

    useEffect(() => {
        const loadCounts = async () => {
        const { data: employees, error } = await supabase
            .rpc('get_employee_count')

        console.log('Employee count:', employees)
        console.log('Employee count error:', error)

        if (!error) {
            setEmployeeCount(Number(employees ?? 0))
        }

            if (role === 'admin') {
                const { count: users } = await supabase
                    .from('ems-users')
                    .select('*', { count: 'exact', head: true })

                setUserCount(users ?? 0)
            }
        }

        void loadCounts()
    }, [role])

    return (
        <Stack w="100%" gap="1.5rem">
            <Box>
                <Heading fontSize={{ base: '1.25rem', md: '1.5rem' }}>
                    Dashboard
                </Heading>
                <Text color="fg.muted" fontSize="sm" mt={1}>
                    Welcome to your Employee Management System.
                </Text>
            </Box>

            <SimpleGrid columns={{ base: 1, md: role === 'admin' ? 2 : 1 }} gap={4}>
                <Box p={5} borderWidth="1px" borderRadius="md" bg="bg.panel">
                    <Flex justify="space-between" align="center">
                        <Box>
                            <Text color="fg.muted" fontSize="sm">
                                Total Employees
                            </Text>
                            <Heading size="2xl" mt={2}>
                                {employeeCount}
                            </Heading>
                        </Box>
                        <LuUsers size={28} />
                    </Flex>
                    <Button
                        mt={5}
                        size="sm"
                        variant="outline"
                        onClick={() => navigate('/employees')}
                    >
                        View Employees <LuArrowRight />
                    </Button>
                </Box>

                {role === 'admin' && (
                    <Box p={5} borderWidth="1px" borderRadius="md" bg="bg.panel">
                        <Flex justify="space-between" align="center">
                            <Box>
                                <Text color="fg.muted" fontSize="sm">
                                    Total System Users
                                </Text>
                                <Heading size="2xl" mt={2}>
                                    {userCount}
                                </Heading>
                            </Box>
                            <LuUserCog size={28} />
                        </Flex>
                        <Button
                            mt={5}
                            size="sm"
                            variant="outline"
                            onClick={() => navigate('/users')}
                        >
                            Manage Users <LuArrowRight />
                        </Button>
                    </Box>
                )}
            </SimpleGrid>
        </Stack>
    )
}
