"use client";

import {Link} from "@/i18n/routing";
import {useState} from "react";
import {SubmitHandler} from "react-hook-form";
import {Checkbox, Password, Button, Input, Alert} from "rizzui";
import {Form} from "@core/ui/form";
import {routes} from "@core/config/routes";
import {loginSchema, LoginSchema} from "@/validators/login.schema";
import {useTranslations} from "next-intl";
import {useSearchParams} from "next/navigation";
import {usePresets} from "@config/color-presets";
import {useApplyColorPreset, useColorPresets} from "@/layouts/settings/use-theme-color";
import {signIn} from "next-auth/react";

const initialValues: LoginSchema = {
  username: "ineph@kimia.pro",
  password: "azerty",
  rememberMe: false,
};

export default function LoginForm() {
  const t = useTranslations("");
  const [reset, setReset] = useState({});
  const [errorMessage, setErrorMessage] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState<boolean>(false);
  const searchParams = useSearchParams()
  const callbackUrl: string = searchParams.get('callbackUrl') ?? routes.self.index;

  const COLOR_PRESETS = usePresets();
  const { colorPresets } = useColorPresets();
  useApplyColorPreset<any>(colorPresets ?? COLOR_PRESETS[0].colors);

  const onSubmit: SubmitHandler<LoginSchema> = async (data) => {
    try {
      setIsLoading(true)
      setErrorMessage(null)
      const result = await signIn('credentials', {
        email: data.username,
        password: data.password,
        callbackUrl,
        redirect: true
      });

      if (result?.error) {
        setErrorMessage(t("auth.message.bad_password"));
        return;
      }

      setIsLoading(false)
      setReset({username: '', password: '', rememberMe: false})
    } catch (err) {
      setIsLoading(false)
      setErrorMessage("Une erreur s'est produite. Veuillez réessayer.");
      console.error('Login failed: ', err);
    }
  };

  return (
    <>
      <Form<LoginSchema>
        validationSchema={loginSchema}
        resetValues={reset}
        onSubmit={onSubmit}
        useFormProps={{
          mode: "onChange",
          defaultValues: initialValues,
        }}
      >
        {({register, formState: {errors}}) => (
          <div className="space-y-5">
            {
              errorMessage && (
                <Alert color="danger">
                  {errorMessage}
                </Alert>
              )
            }
            <Input
              type="text"
              size="lg"
              label="Email"
              placeholder="Enter your username"
              className="[&>label>span]:font-medium"
              inputClassName="text-sm"
              {...register("username")}
              error={errors.username?.message}
            />
            <Password
              label="Password"
              placeholder="Enter your password"
              size="lg"
              className="[&>label>span]:font-medium"
              inputClassName="text-sm"
              {...register("password")}
              error={errors.password?.message}
            />
            <div className="flex items-center justify-between pb-2">
              <Checkbox
                {...register("rememberMe")}
                label={t("form.form-remember-me")}
                variant="flat"
                className="[&>label>span]:font-medium"
              />
              <Link
                href={routes.auth.forgotPassword}
                className="h-auto p-0 text-sm font-semibold text-blue underline transition-colors hover:text-gray-900 hover:no-underline"
              >
                {t("layout.sidebar-menu-forgot-password")}
              </Link>
            </div>
            <Button
              className="w-full"
              type="submit"
              size="lg"
              isLoading={isLoading}
            >
              {t("layout.sidebar-menu-sign-in")}
            </Button>
          </div>
        )}
      </Form>
      {/* <Text className="mt-6 text-center leading-loose text-gray-500 lg:mt-8 lg:text-start">
        {t("form.form-dont-have-an-account")}{" "}
        <Link
          href={routes.auth.register}
          className="font-semibold text-gray-700 transition-colors hover:text-blue"
        >
          Sign Up
        </Link>
      </Text> */}
    </>
  );
}
