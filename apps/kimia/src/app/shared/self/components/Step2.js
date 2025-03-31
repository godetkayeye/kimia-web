import React from 'react'
import { Button, FormItem, FormContainer, Select, Input } from 'components/ui'
import { Field, Form, Formik } from 'formik'
import { HiArrowSmLeft } from 'react-icons/hi'
import * as Yup from 'yup'

const validationSchema = Yup.object().shape({
    organizationName: Yup.string().required('Le nom de votre établissement est obligatoire'),
    organizationSize: Yup.string().required(
        'Veuillez sélectionner la taille de votre établissement'
    ),
})

const sizes = [
    { label: '2 ~ 10 membres', value: '2~10' },
    { label: '11 ~ 50 membres', value: '11~50' },
    { label: '51 ~ 200 membres', value: '51~200' },
    { label: '201 ~ 500 membres', value: '201~500' },
]

const Step2 = ({ onNext, onBack }) => {
    return (
        <div className="text-center">
            <h3 className="mb-2">Parlez nous de votre établissement</h3>
            <div className="mt-8 max-w-[600px] lg:min-w-[600px] mx-auto">
                <Formik
                    initialValues={{
                        organizationName: '',
                        organizationSize: '',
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
                                        label="Nom de votre établissement"
                                        invalid={
                                            errors.organizationName &&
                                            touched.organizationName
                                        }
                                        errorMessage={errors.organizationName}
                                    >
                                        <Field
                                            type="text"
                                            autoComplete="off"
                                            name="organizationName"
                                            placeholder="Nom de votre établissement..."
                                            component={Input}
                                        />
                                    </FormItem>
                                    <FormItem
                                        label="Taille de votre établissement"
                                        invalid={
                                            errors.organizationSize &&
                                            touched.organizationSize
                                        }
                                        errorMessage={errors.organizationSize}
                                    >
                                        <Field name="organizationSize">
                                            {({ field, form }) => (
                                                <Select
                                                    placeholder="Taille de votre établissement..."
                                                    field={field}
                                                    form={form}
                                                    options={sizes}
                                                    value={sizes.filter(
                                                        (size) =>
                                                            size.value ===
                                                            values.organizationSize
                                                    )}
                                                    onChange={(size) =>
                                                        form.setFieldValue(
                                                            field.name,
                                                            size.value
                                                        )
                                                    }
                                                />
                                            )}
                                        </Field>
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

export default Step2
