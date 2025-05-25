import { useFormContext } from 'react-hook-form';
import { Input } from 'rizzui';
import cn from '@core/utils/class-names';
import FormGroup from '@/app/shared/form-group';

export default function ArticleSeo({ className }: { className?: string }) {
  const {
    register,
    formState: { errors },
  } = useFormContext();

  return (
    <FormGroup
      title="Search Engine Optimization"
      description="Add your product's seo info here"
      className={cn(className)}
    >
      <Input
        label="Nom de page"
        placeholder="page title"
        {...register('seo.title')}
        error={errors.seo?.title?.message as string}
      />
      <Input
        label="Mots-clés"
        placeholder="meta keywords"
        {...register('seo.keywords')}
        error={errors.seo?.keywords?.message as string}
      />
      <Input
        label="Meta Description"
        placeholder="meta description"
        {...register('seo.description')}
        error={errors.seo?.description?.message as string}
      />
      <Input
        label="L'url public de l'article"
        type="url"
        placeholder="https://"
        {...register('seo.url')}
        error={errors.seo?.url?.message as string}
      />
    </FormGroup>
  );
}
