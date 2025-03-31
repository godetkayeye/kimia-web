import React from 'react'
import { Button, FormItem, FormContainer, Input } from 'components/ui'
import { Field, Form, Formik } from 'formik'
import { HiArrowSmLeft } from 'react-icons/hi'
import * as Yup from 'yup'

const validationSchema = Yup.object().shape({
    organizationCode: Yup.string().required("Le code d'invitation"),
})

const InvitationCode = ({ onNext, onBack }) => {
    return (
        <div className="text-center">
            <h3 className="mb-2">Joindre une équipe</h3>
            <div className="mt-8 max-w-[600px] lg:min-w-[600px] mx-auto">
                <Formik
                    initialValues={{
                        organizationCode: '',
                    }}
                    validationSchema={validationSchema}
                    onSubmit={(values) => {
                        onNext?.()
                    }}
                >
                    {({ values, touched, errors }) => {
                        return (
                            <Form>
                                <FormContainer>
                                    <FormItem
                                        label="Code de l'invitation"
                                        invalid={
                                            errors.organizationCode &&
                                            touched.organizationCode
                                        }
                                        errorMessage={errors.organizationCode}
                                    >
                                        <Field
                                            type="text"
                                            autoComplete="off"
                                            name="organizationName"
                                            placeholder="Code de l'invitation..."
                                            component={Input}
                                        />
                                    </FormItem>
                                    <FormItem>
                                        <Button
                                            block
                                            variant="solid"
                                            type="submit"
                                        >
                                            Continuer
                                        </Button>
                                        <Button
                                            className="mt-4"
                                            variant="plain"
                                            onClick={onBack}
                                            type="button"
                                            icon={<HiArrowSmLeft />}
                                            block
                                        >
                                            Retour
                                        </Button>
                                    </FormItem>
                                </FormContainer>
                            </Form>
                        )
                    }}
                </Formik>
            </div>
        </div>
    )
}

export default InvitationCode
