import { Controller, useFormContext } from 'react-hook-form';
import { Switch, Select } from 'rizzui';
import cn from '@core/utils/class-names';
import FormGroup from '@/app/shared/form-group';
import { ArticleStatusEnum } from '@core/types/article';
import {useTranslations} from "next-intl";

interface ArticleVisibilityProps {
  className?: string;
}

export default function ArticleVisibility({ className }: ArticleVisibilityProps) {
  const {
    control,
    formState: { errors },
  } = useFormContext();
  const t = useTranslations();

  const statusOptions = Object.values(ArticleStatusEnum).map(status => ({
    label: t(`article.status.${status}`),
    value: status,
  }));

  return (
    <FormGroup
      title="Visibilité et statut"
      description="Gérez la visibilité et le statut de votre article"
      className={cn(className)}
    >
        <Controller
            name="status"
            control={control}
            render={({ field }) => (
                <Select
                    label="Statut"
                    placeholder="Sélectionnez un statut"
                    options={statusOptions}
                    value={field.value}
                    onChange={field.onChange}
                    getOptionValue={(option) => option.value}
                    displayValue={(selected) =>
                        statusOptions.find(option => option.value === selected)?.label ?? ''
                    }
                    error={errors.status?.message as string}
                />
            )}
        />

      <Controller
        name="isVisible"
        control={control}
        render={({ field: { value, onChange } }) => (
          <div className="col-span-full flex items-center">
            <Switch
              label="Visible dans le catalogue"
              checked={value}
              onChange={onChange}
            />
          </div>
        )}
      />
      
      <Controller
        name="isFeatured"
        control={control}
        render={({ field: { value, onChange } }) => (
          <div className="col-span-full flex items-center">
            <Switch
              label="Article mis en avant"
              checked={value}
              onChange={onChange}
            />
          </div>
        )}
      />
    </FormGroup>
  );
}