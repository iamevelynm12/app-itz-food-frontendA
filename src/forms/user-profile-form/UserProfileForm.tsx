import { z } from 'zod';
import{ useForm, Controller } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { Field, FieldGroup, FieldLabel} from '@/components/ui/field';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { fi } from 'zod/v4/locales';
import { Input } from 'node_modules/@base-ui/react/esm/toolbar/index.parts';



const formSchema = z.object({
    email: z.string().optional(),
    name: z.string({error:"El nombre debe ser requerido"})
    .min(3, {error:"El nombre debe tener al menos 3 caracteres"}  ),
    address: z.string({error:"La dirección debe ser requerida"}),
    city: z.string({error:"La ciudad debe ser requerida"}),
    country: z.string({error:"El país debe ser requerido"}),
});

export type UserFormData=z.infer<typeof formSchema>;

type Props={
    onSave:(userProfile:UserFormData)=>void;
}

export default function UserProfileForm({onSave}:Props) {
    const form= useForm<UserFormData>({
        resolver: zodResolver(formSchema)
    })//fin form
  return (
    <Card>
       <form onSubmit={(e)=>{
        //evita el comportamiento por defecto del formulario
        e.preventDefault();
        form.handleSubmit(onSave);
       }}
            className='space-y-4 bg-gray-50 rounded-lg md:pd-10'
        >
        <CardHeader>
            <CardTitle>
                Perfil del usuario
            </CardTitle>
            <CardDescription>
                Consulta y cambia la información de tu perfil aquí
            </CardDescription>
        </CardHeader>
        <CardContent>
            <FieldGroup>
                <Controller>
                    name="email"
                    control={form.control}
                    render={({ field })=>(
                        <Field>
                            <FieldLabel>Email</FieldLabel>
                            <Input
                                {...field}
                                id="email"
                                placeholder='Ingresa tu email'
                                />
                                {fieldState.invalid &&(
                                    <FieldError errors={[fieldState.error]}/>
                                )}

                        </Field>
                        
                    )}
                </Controller>
            </FieldGroup>
        </CardContent>
        </form> 
    </Card>
  )
}
