
import { useState, type FormEvent } from 'react'
import {
    Button,
    CloseButton,
    Dialog,
    Field,
    Input,
    Portal,
    SimpleGrid,
    Text,
} from '@chakra-ui/react'
import {
    EMPTY_EMPLOYEE_FORM,
    EMPLOYEE_FIELDS,
    type Employee,
    type EmployeeFormValues,
} from '@/types/employee'

interface EmployeeFormDialogProps {
    open: boolean
    employee: Employee | null
    onClose: () => void
    onSubmit: (values: EmployeeFormValues) => Promise<void>
}

type FormErrors = Partial<Record<keyof EmployeeFormValues, string>>

export default function EmployeeFormDialog({
    open,
    employee,
    onClose,
    onSubmit,
}: EmployeeFormDialogProps) {
    const [values, setValues] = useState<EmployeeFormValues>(() =>
        employee
            ? {
                f_name: employee.f_name,
                m_name: employee.m_name,
                l_name: employee.l_name,
                ext_name: employee.ext_name,
                email: employee.email,
                phone: employee.phone,
            }
            : { ...EMPTY_EMPLOYEE_FORM }
    )

    const [errors, setErrors] = useState<FormErrors>({})
    const [saving, setSaving] = useState(false)
    const [submitError, setSubmitError] = useState('')

    const validateForm = () => {
        const newErrors: FormErrors = {}

        const firstName = values.f_name.trim()
        const lastName = values.l_name.trim()
        const email = values.email.trim()
        const phone = values.phone.trim()

        if (!firstName) {
            newErrors.f_name = 'First name is required.'
        } else if (firstName.length < 2) {
            newErrors.f_name = 'First name must have at least 2 characters.'
        }

        if (!lastName) {
            newErrors.l_name = 'Last name is required.'
        } else if (lastName.length < 2) {
            newErrors.l_name = 'Last name must have at least 2 characters.'
        }

        if (!email) {
            newErrors.email = 'Email is required.'
        } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
            newErrors.email = 'Enter a valid email address.'
        }

        if (!phone) {
            newErrors.phone = 'Phone number is required.'
        } else if (!/^\+?[0-9]{10,15}$/.test(phone)) {
            newErrors.phone =
                'Enter 10–15 digits. You may include a leading +.'
        }

        setErrors(newErrors)

        return Object.keys(newErrors).length === 0
    }

    const handleSubmit = async (e: FormEvent) => {
        e.preventDefault()
        setSubmitError('')

        if (!validateForm()) return

        setSaving(true)

        try {
            await onSubmit({
                f_name: values.f_name.trim(),
                m_name: values.m_name.trim(),
                l_name: values.l_name.trim(),
                ext_name: values.ext_name.trim(),
                email: values.email.trim(),
                phone: values.phone.trim(),
            })

            onClose()
        } catch (error) {
            console.error('Employee form submission failed:', error)
            setSubmitError('Unable to save employee. Please try again.')
        } finally {
            setSaving(false)
        }
    }

    return (
        <Dialog.Root
            open={open}
            onOpenChange={(details) => {
                if (!details.open && !saving) onClose()
            }}
            placement='center'
        >
            <Portal>
                <Dialog.Backdrop />
                <Dialog.Positioner px='1rem'>
                    <Dialog.Content maxW='32rem' borderRadius='sm'>
                        <form onSubmit={handleSubmit} noValidate>
                            <Dialog.Header>
                                <Dialog.Title fontSize='1.125rem'>
                                    {employee ? 'Update Employee' : 'Add Employee'}
                                </Dialog.Title>
                            </Dialog.Header>

                            <Dialog.Body>
                                <SimpleGrid
                                    columns={{ base: 1, md: 2 }}
                                    gap='0.875rem'
                                >
                                    {EMPLOYEE_FIELDS.map((field) => (
                                        <Field.Root
                                            key={field.key}
                                            required={field.required}
                                            invalid={!!errors[field.key]}
                                        >
                                            <Field.Label fontSize='0.8125rem'>
                                                {field.label}
                                            </Field.Label>

                                            <Input
                                                type={field.type ?? 'text'}
                                                value={values[field.key]}
                                                onChange={(e) => {
                                                    const value = e.target.value

                                                    setValues((prev) => ({
                                                        ...prev,
                                                        [field.key]: value,
                                                    }))

                                                    setErrors((prev) => ({
                                                        ...prev,
                                                        [field.key]: undefined,
                                                    }))
                                                }}
                                                placeholder={field.placeholder}
                                                h='2.5rem'
                                                fontSize='0.875rem'
                                                maxLength={field.key === 'phone' ? 16 : 100}
                                            />

                                            {errors[field.key] && (
                                                <Field.ErrorText>
                                                    {errors[field.key]}
                                                </Field.ErrorText>
                                            )}
                                        </Field.Root>
                                    ))}
                                </SimpleGrid>

                                {submitError && (
                                    <Text color='red.500' fontSize='sm' mt='3'>
                                        {submitError}
                                    </Text>
                                )}
                            </Dialog.Body>

                            <Dialog.Footer gap='0.5rem'>
                                <Button
                                    type='button'
                                    variant='outline'
                                    size='sm'
                                    onClick={onClose}
                                    disabled={saving}
                                >
                                    Cancel
                                </Button>

                                <Button
                                    type='submit'
                                    size='sm'
                                    loading={saving}
                                >
                                    {employee ? 'Update' : 'Add'}
                                </Button>
                            </Dialog.Footer>

                            <Dialog.CloseTrigger asChild>
                                <CloseButton size='sm' disabled={saving} />
                            </Dialog.CloseTrigger>
                        </form>
                    </Dialog.Content>
                </Dialog.Positioner>
            </Portal>
        </Dialog.Root>
    )
}
